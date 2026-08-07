import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { NewsItem } from '@/types/news';
import { rssFeeds } from '@/config/rssFeeds';
import { parseRSSFeed, fetchArticleContent } from '@/utils/rssParser';
import {
    mainNews,
    sideNews,
    mostReadNews,
    agendaNews,
    worldNews,
    ankaraNews,
    sportNews,
    techNews,
    ekonomiNews,
    yasamNews,
} from '@/data/newsData';

// ─── Admin-side news entry ───
export interface AdminNewsEntry {
    id: number;
    title: string;
    summary: string;
    category: string;
    status: 'yayinda' | 'taslak' | 'pasif';
    date: string;
    reads: number;
    image: string;
    content: string;
    slug: string;
    subCategory?: string;
    source?: string; // RSS kaynak etiketi (ör. "NTV")
    link?: string;   // RSS haberinin orijinal URL'si
}

function toSlug(title: string): string {
    return title
        .toLowerCase()
        .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i')
        .replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .slice(0, 80);
}

function toNewsItem(entry: AdminNewsEntry): NewsItem {
    return {
        id: String(entry.id),
        title: entry.title,
        summary: entry.summary,
        image: entry.image,
        category: entry.category,
        author: entry.source ?? 'G24 Haber',
        publishedAt: entry.date.includes('T') ? entry.date : `${entry.date}T10:00:00`,
        readTime: entry.content
            ? `${Math.max(1, Math.ceil(entry.content.split(/\s+/).length / 200))} dk`
            : '2 dk',
        slug: entry.slug,
        content: entry.content,
        subCategory: entry.subCategory,
        link: entry.link,
    };
}

function dedupeNewsItems(items: NewsItem[]): NewsItem[] {
    const slugs = new Set<string>();
    const result: NewsItem[] = [];
    for (const item of items) {
        if (!item.slug || slugs.has(item.slug)) continue;
        slugs.add(item.slug);
        result.push(item);
    }
    return result;
}

function toAdminEntry(item: NewsItem, index: number): AdminNewsEntry {
    return {
        id: 1000000 + index,
        title: item.title,
        summary: item.summary || item.content || '',
        category: item.category,
        status: 'yayinda',
        date: item.publishedAt,
        reads: Math.max(100, Math.floor(Math.random() * 2500) + 150),
        image: item.image,
        content: item.content || item.summary || '',
        slug: item.slug,
        subCategory: item.subCategory,
        source: 'G24 Haber',
    };
}

const fallbackAdminNews: AdminNewsEntry[] = dedupeNewsItems([
    mainNews,
    ...sideNews,
    ...mostReadNews,
    ...agendaNews,
    ...worldNews,
    ...ankaraNews,
    ...sportNews,
    ...techNews,
    ...ekonomiNews,
    ...yasamNews,
]).map((item, index) => toAdminEntry(item, index));

// ─── Canlı RSS Çekme ───
// Tüm feed'ler paralel çekilir, slug bazında tekilleştirilir.
// ID için sabit base + feed index + item index kullanılır (çakışma olmaz).
async function fetchLiveNews(): Promise<AdminNewsEntry[]> {
    const BASE_ID = 2_000_000;

    const results = await Promise.allSettled(
        rssFeeds.map((feed, feedIdx) =>
            parseRSSFeed(feed.url, feed.category).then(items =>
                items.map((item, itemIdx): AdminNewsEntry => ({
                    id: BASE_ID + feedIdx * 10_000 + itemIdx,
                    title: item.title,
                    summary: item.summary,
                    category: item.category,
                    status: 'yayinda',
                    date: item.date,
                    reads: 100 + feedIdx * 37 + itemIdx * 13,
                    image: item.image,
                    // Önce özeti content olarak koy; tam metin aşağıda çekilir
                    content: item.content || item.summary,
                    slug: toSlug(item.title),
                    subCategory: '',
                    source: feed.label,
                    link: item.link,
                }))
            )
        )
    );

    const rawEntries: AdminNewsEntry[] = [];
    let successCount = 0;

    for (const result of results) {
        if (result.status === 'fulfilled' && result.value.length > 0) {
            rawEntries.push(...result.value);
            successCount++;
        }
    }

    // Tam metin çekme — her haberin orijinal sayfasına gidip
    // Readability ile ana metni al. Performans için feed başına
    // ilk N haber için yapılır (her biri ayrı HTTP isteği).
    // Tarayıcı aynı origin'e çok fazla paralel istek gönderince
    // throttle eder ve timeout'a düşer; bu yüzden istekleri
    // sınırlı sayıda eşzamanlı (concurrency) çalıştırıyoruz.
    const FULL_TEXT_PER_FEED = 5;
    const CONCURRENCY = 4;

    const candidates: AdminNewsEntry[] = [];
    for (const entry of rawEntries) {
        // Feed başına ilk N haberi seç (id'den feed index'ini çıkar)
        const itemIdx = (entry.id - BASE_ID) % 10_000;
        if (itemIdx >= FULL_TEXT_PER_FEED) continue;
        if (!entry.link) continue;
        candidates.push(entry);
    }

    let cursor = 0;
    async function worker() {
        while (cursor < candidates.length) {
            const entry = candidates[cursor++];
            const fullText = await fetchArticleContent(entry.link!);
            if (fullText && fullText.length > 300) {
                entry.content = fullText;
            }
        }
    }

    // Sınırlı sayıda worker'ı paralel başlat ve hepsini bekle
    const workers = Array.from({ length: Math.min(CONCURRENCY, candidates.length) }, () => worker());
    await Promise.allSettled(workers);

    // Slug bazında tekilleştir
    const seenSlugs = new Set<string>();
    const allEntries: AdminNewsEntry[] = [];
    for (const entry of rawEntries) {
        if (entry.slug && !seenSlugs.has(entry.slug)) {
            seenSlugs.add(entry.slug);
            allEntries.push(entry);
        }
    }

    console.log(`[RSS] ${successCount}/${rssFeeds.length} feed başarılı → ${allEntries.length} tekil haber`);
    return allEntries;
}

// ─── Context tipi ───
interface NewsContextType {
    adminEntries: AdminNewsEntry[];
    addNews: (entry: Omit<AdminNewsEntry, 'id' | 'slug' | 'reads'>) => void;
    updateNews: (id: number, entry: Partial<AdminNewsEntry>) => void;
    deleteNews: (id: number) => void;
    toggleStatus: (id: number) => void;

    publishedNews: NewsItem[];
    getByCategory: (category: string) => NewsItem[];
    getBySlug: (slug: string) => NewsItem | undefined;
    heroNews: NewsItem | undefined;
    sideNews: NewsItem[];
    trendingNews: NewsItem[];
    isLoadingLive: boolean;
    rssError: boolean;
}

const NewsContext = createContext<NewsContextType | null>(null);

const STORAGE_KEY = 'g24-ns-data';
// 5 dakikada bir yenile
const REFRESH_INTERVAL_MS = 5 * 60 * 1000;

export function NewsProvider({ children }: { children: ReactNode }) {
    const [entries, setEntries] = useState<AdminNewsEntry[]>(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored) as AdminNewsEntry[];
                if (Array.isArray(parsed) && parsed.every(item => item && typeof item.id === 'number' && typeof item.slug === 'string')) {
                    return parsed;
                }
            }
        } catch {
            // localStorage okunamadı, fallback'e dön
        }
        return fallbackAdminNews;
    });

    // Başlangıçta false — statik fallback haberler hemen gösterilir,
    // RSS çekilince state güncellenir ve haberler üzerine yazılır.
    const [isLoadingLive, setIsLoadingLive] = useState(false);
    const [rssError, setRssError] = useState(false);

    // Yerel (admin tarafından girilen) haberleri localStorage'a kaydet
    useEffect(() => {
        const localEntries = entries.filter(e => e.id < 2000000);
        if (localEntries.length > 0) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(localEntries));
            } catch {
                // localStorage dolu olabilir, sessizce geç
            }
        }
    }, [entries]);

    // İlk yüklemede ve periyodik olarak RSS çek
    useEffect(() => {
        let mounted = true;

        const loadLiveNews = async () => {
            if (!mounted) return;
            setRssError(false);

            const liveNews = await fetchLiveNews();

            if (!mounted) return;

            if (liveNews.length > 0) {
                setEntries(prev => {
                    const localEntries = prev.filter(e => e.id < 2000000);
                    const localSlugs = new Set(localEntries.map(e => e.slug));
                    const uniqueLive = liveNews.filter(l => !localSlugs.has(l.slug));
                    return [...uniqueLive, ...localEntries];
                });
            } else {
                setRssError(true);
                console.warn('[RSS] Hiçbir feed\'den haber çekilemedi, statik veriler gösteriliyor.');
            }
        };

        loadLiveNews();

        const interval = setInterval(() => {
            console.log('[RSS] Otomatik yenileme...');
            loadLiveNews();
        }, REFRESH_INTERVAL_MS);

        return () => {
            mounted = false;
            clearInterval(interval);
        };
    }, []);

    // ── CRUD ──
    const addNews = (entry: Omit<AdminNewsEntry, 'id' | 'slug' | 'reads'>) => {
        const newEntry: AdminNewsEntry = {
            ...entry,
            id: Date.now(),
            slug: toSlug(entry.title),
            reads: 0,
        };
        setEntries(prev => [newEntry, ...prev]);
    };

    const updateNews = (id: number, updates: Partial<AdminNewsEntry>) => {
        setEntries(prev =>
            prev.map(e => {
                if (e.id !== id) return e;
                const updated = { ...e, ...updates };
                if (updates.title) updated.slug = toSlug(updates.title);
                return updated;
            })
        );
    };

    const deleteNews = (id: number) => {
        setEntries(prev => prev.filter(e => e.id !== id));
    };

    const toggleStatus = (id: number) => {
        setEntries(prev =>
            prev.map(e =>
                e.id !== id ? e : { ...e, status: e.status === 'yayinda' ? 'pasif' : 'yayinda' }
            )
        );
    };

    // ── Public reads ──
    const published = entries
        .filter(e => e.status === 'yayinda')
        .sort((a, b) => b.date.localeCompare(a.date));

    const publishedNews = published.map(toNewsItem);

    const getByCategory = (category: string) =>
        publishedNews.filter(n => n.category === category);

    const getBySlug = (slug: string) =>
        publishedNews.find(n => n.slug === slug);

    const heroNews = publishedNews[0];
    const sideNews = publishedNews.slice(1, 4);
    const trendingNews = publishedNews.slice(0, 5);

    return (
        <NewsContext.Provider
            value={{
                adminEntries: entries,
                addNews,
                updateNews,
                deleteNews,
                toggleStatus,
                publishedNews,
                getByCategory,
                getBySlug,
                heroNews,
                sideNews,
                trendingNews,
                isLoadingLive,
                rssError,
            }}
        >
            {children}
        </NewsContext.Provider>
    );
}

export function useNews() {
    const ctx = useContext(NewsContext);
    if (!ctx) throw new Error('useNews must be used within NewsProvider');
    return ctx;
}

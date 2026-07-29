export interface ParsedRSSItem {
    id: string;
    title: string;
    summary: string;
    category: string;
    image: string;
    date: string;
    content: string;
    link: string;
}

/** HTML tag ve entity temizleme */
function cleanHTML(html: string): string {
    if (!html) return '';
    return html
        .replace(/<[^>]*>?/gm, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#039;/g, "'")
        .replace(/&apos;/g, "'")
        .replace(/&nbsp;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

/**
 * Tek bir proxy URL üretici — allorigins /get endpoint'i.
 * Bu endpoint JSON sarmalıyla birlikte charset'i düzgün handle eder.
 * Fallback: corsproxy.io
 */
type ProxyFn = (url: string) => { proxyUrl: string; mode: 'json' | 'raw' };

const PROXIES: ProxyFn[] = [
    (url) => ({
        proxyUrl: `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`,
        mode: 'json',
    }),
    (url) => ({
        proxyUrl: `https://corsproxy.io/?${encodeURIComponent(url)}`,
        mode: 'raw',
    }),
    (url) => ({
        proxyUrl: `http://localhost:3001/rss?url=${encodeURIComponent(url)}`,
        mode: 'raw',
    }),
];

/** Proxy'lerden XML string alır */
async function fetchXML(url: string): Promise<string> {
    for (const proxyFn of PROXIES) {
        const { proxyUrl, mode } = proxyFn(url);
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 8000);

        try {
            const res = await fetch(proxyUrl, {
                signal: controller.signal,
                headers: { Accept: 'application/json, application/rss+xml, application/xml, text/xml, */*' },
            });
            clearTimeout(timer);
            if (!res.ok) continue;

            let text: string;

            if (mode === 'json') {
                // allorigins /get → { contents: "<xml...", status: { ... } }
                const json = await res.json() as { contents?: string };
                text = json.contents ?? '';
            } else {
                text = await res.text();
            }

            const trimmed = text.trim();
            if (
                trimmed.startsWith('<?xml') ||
                trimmed.startsWith('<rss') ||
                trimmed.includes('<channel>') ||
                trimmed.includes('<feed')
            ) {
                return text;
            }
        } catch {
            clearTimeout(timer);
        }
    }
    return '';
}

/**
 * RSS / Atom XML feed'ini çekip parse eder.
 */
export async function parseRSSFeed(url: string, category: string): Promise<ParsedRSSItem[]> {
    const xmlText = await fetchXML(url);

    if (!xmlText) {
        console.warn(`[RSS] ✗ Erişilemedi: ${url}`);
        return [];
    }

    try {
        const parser = new DOMParser();
        const doc = parser.parseFromString(xmlText, 'text/xml');

        if (doc.querySelector('parsererror')) {
            // Atom feed olabilir, tekrar dene
            const doc2 = parser.parseFromString(xmlText, 'application/xml');
            if (doc2.querySelector('parsererror')) {
                console.warn(`[RSS] XML parse hatası: ${url}`);
                return [];
            }
        }

        // RSS <item> veya Atom <entry> desteği
        const items = Array.from(
            doc.querySelectorAll('item').length > 0
                ? doc.querySelectorAll('item')
                : doc.querySelectorAll('entry')
        );

        if (items.length === 0) {
            console.warn(`[RSS] 0 item: ${url}`);
            return [];
        }

        const parsed: ParsedRSSItem[] = [];

        for (let i = 0; i < items.length; i++) {
            const item = items[i];

            // ── Başlık ──────────────────────────────────────────────────
            const title = cleanHTML(item.querySelector('title')?.textContent ?? '');
            if (!title) continue;

            // ── Link ────────────────────────────────────────────────────
            // RSS: <link>url</link>  |  Atom: <link href="url" />
            const linkEl = item.querySelector('link');
            const link =
                linkEl?.getAttribute('href') ??
                linkEl?.textContent?.trim() ??
                '';

            // ── Özet ────────────────────────────────────────────────────
            const rawDesc =
                item.querySelector('description')?.textContent ??
                item.querySelector('summary')?.textContent ??
                item.querySelector('content')?.textContent ??
                '';
            let summary = cleanHTML(rawDesc);
            if (summary.length > 240) summary = summary.slice(0, 240) + '...';

            // ── Tarih ───────────────────────────────────────────────────
            const rawDate =
                item.querySelector('pubDate')?.textContent ??
                item.querySelector('published')?.textContent ??
                item.querySelector('updated')?.textContent ??
                item.querySelector('date')?.textContent ?? '';
            let dateIso = new Date().toISOString();
            if (rawDate) {
                const d = new Date(rawDate);
                if (!isNaN(d.getTime())) dateIso = d.toISOString();
            }

            // ── Görsel ──────────────────────────────────────────────────
            let imageUrl = '';

            // 1) <enclosure url="...">
            const enclosure = item.querySelector('enclosure');
            if (enclosure?.getAttribute('url')) {
                imageUrl = enclosure.getAttribute('url')!;
            }

            // 2) <media:content url="..."> veya <media:thumbnail url="...">
            if (!imageUrl) {
                const mc = item.getElementsByTagNameNS('*', 'content')[0];
                const mt = item.getElementsByTagNameNS('*', 'thumbnail')[0];
                imageUrl = mc?.getAttribute('url') ?? mt?.getAttribute('url') ?? '';
            }

            // 3) Description / content içindeki <img src="...">
            if (!imageUrl) {
                const htmlSrc = rawDesc || (item.querySelector('content\\:encoded')?.textContent ?? '');
                const match = htmlSrc.match(/<img[^>]+src=["']([^"']+)["']/);
                if (match?.[1]) imageUrl = match[1];
            }

            // 4) Fallback placeholder (deterministik seed → her seferinde aynı resim)
            if (!imageUrl) {
                const seed = encodeURIComponent(title.slice(0, 20));
                imageUrl = `https://picsum.photos/seed/${seed}/800/450`;
            }

            parsed.push({
                id: `rss-${category}-${i}-${Date.now()}`,
                title,
                summary,
                category,
                image: imageUrl,
                date: dateIso,
                content: summary,
                link,
            });
        }

        console.log(`[RSS] ✓ ${parsed.length} haber — ${category} (${url.replace('https://', '').split('/')[0]})`);
        return parsed;

    } catch (err) {
        console.warn(`[RSS] Parse hatası (${url}):`, err);
        return [];
    }
}

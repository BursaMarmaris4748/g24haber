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
 * Kendi Vercel API route'umuzu kullanarak XML çeker.
 * Yerel geliştirmede de aynı endpoint çalışır (Vite proxy sayesinde).
 */
async function fetchXML(url: string): Promise<string> {
    const endpoint = `/api/rss?url=${encodeURIComponent(url)}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);

    try {
        const res = await fetch(endpoint, {
            signal: controller.signal,
            headers: { Accept: 'text/xml, application/xml, */*' },
        });
        clearTimeout(timer);

        if (!res.ok) {
            console.warn(`[RSS] API ${res.status}: ${url}`);
            return '';
        }

        return await res.text();
    } catch (err) {
        clearTimeout(timer);
        console.warn(`[RSS] Fetch hatası: ${url}`, err);
        return '';
    }
}

/**
 * Haber sayfasının HTML'ini çekip Readability ile ana metni çıkarır.
 * Kendi Vercel API route'umuzu kullanır (CORS ve server-side parse için).
 * Başarısız olursa boş string döner — çağıran taraf fallback'e düşer.
 */
export async function fetchArticleContent(link: string): Promise<string> {
    if (!link) return '';

    const endpoint = `/api/article?url=${encodeURIComponent(link)}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);

    try {
        const res = await fetch(endpoint, {
            signal: controller.signal,
            headers: { Accept: 'application/json' },
        });
        clearTimeout(timer);

        if (!res.ok) {
            console.warn(`[Article] API ${res.status}: ${link}`);
            return '';
        }

        const data = await res.json();
        const content = data?.content ?? '';
        return typeof content === 'string' ? content : '';
    } catch (err) {
        clearTimeout(timer);
        console.warn(`[Article] Fetch hatası: ${link}`, err);
        return '';
    }
}

/**
 * RSS / Atom XML feed'ini çekip parse eder.
 */
export async function parseRSSFeed(url: string, category: string): Promise<ParsedRSSItem[]> {
    const xmlText = await fetchXML(url);

    if (!xmlText) return [];

    try {
        const parser = new DOMParser();
        const doc = parser.parseFromString(xmlText, 'text/xml');

        if (doc.querySelector('parsererror')) {
            console.warn(`[RSS] XML parse hatası: ${url}`);
            return [];
        }

        // RSS <item> veya Atom <entry>
        const items = Array.from(
            doc.querySelectorAll('item').length > 0
                ? doc.querySelectorAll('item')
                : doc.querySelectorAll('entry')
        );

        if (items.length === 0) return [];

        const parsed: ParsedRSSItem[] = [];

        for (let i = 0; i < items.length; i++) {
            const item = items[i];

            // Başlık
            const title = cleanHTML(item.querySelector('title')?.textContent ?? '');
            if (!title) continue;

            // Link — RSS: <link>url</link> | Atom: <link href="url" />
            const linkEl = item.querySelector('link');
            const link =
                linkEl?.getAttribute('href') ??
                linkEl?.textContent?.trim() ??
                '';

            // Özet
            const rawDesc =
                item.querySelector('description')?.textContent ??
                item.querySelector('summary')?.textContent ??
                item.querySelector('content')?.textContent ??
                '';
            let summary = cleanHTML(rawDesc);
            if (summary.length > 240) summary = summary.slice(0, 240) + '...';

            // Tarih
            const rawDate =
                item.querySelector('pubDate')?.textContent ??
                item.querySelector('published')?.textContent ??
                item.querySelector('updated')?.textContent ??
                '';
            let dateIso = new Date().toISOString();
            if (rawDate) {
                const d = new Date(rawDate);
                if (!isNaN(d.getTime())) dateIso = d.toISOString();
            }

            // Görsel
            let imageUrl = '';

            // 1) <enclosure url="...">
            const enclosure = item.querySelector('enclosure');
            if (enclosure?.getAttribute('url')) {
                imageUrl = enclosure.getAttribute('url')!;
            }

            // 2) <media:content> veya <media:thumbnail>
            if (!imageUrl) {
                const mc = item.getElementsByTagNameNS('*', 'content')[0];
                const mt = item.getElementsByTagNameNS('*', 'thumbnail')[0];
                imageUrl = mc?.getAttribute('url') ?? mt?.getAttribute('url') ?? '';
            }

            // 3) Description içindeki <img src="...">
            if (!imageUrl && rawDesc.includes('<img')) {
                const m = rawDesc.match(/<img[^>]+src=["']([^"']+)["']/);
                if (m?.[1]) imageUrl = m[1];
            }

            // 4) Fallback
            if (!imageUrl) {
                imageUrl = `https://picsum.photos/seed/${encodeURIComponent(title.slice(0, 20))}/800/450`;
            }

            parsed.push({
                id: `rss-${category}-${i}`,
                title,
                summary,
                category,
                image: imageUrl,
                date: dateIso,
                content: summary,
                link,
            });
        }

        console.log(`[RSS] ✓ ${parsed.length} haber — ${category} (${new URL(url).hostname})`);
        return parsed;

    } catch (err) {
        console.warn(`[RSS] Parse hatası (${url}):`, err);
        return [];
    }
}

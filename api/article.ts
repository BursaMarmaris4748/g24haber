import type { VercelRequest, VercelResponse } from '@vercel/node';
import { JSDOM } from 'jsdom';
import { Readability } from '@mozilla/readability';
import { fetchUrl } from './_fetch';

/**
 * Readability ile haber sayfasından ana metni çıkarır.
 * URL: /api/article?url=<haber-linki>
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=7200');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    const { url } = req.query;

    if (!url || typeof url !== 'string') {
        res.status(400).json({ error: 'url parametresi gerekli' });
        return;
    }

    if (!/^https?:\/\//i.test(url)) {
        res.status(400).json({ error: 'Geçersiz URL' });
        return;
    }

    try {
        const html = await fetchUrl(url);

        // HTML mi kontrol et
        const trimmed = html.trim();
        if (!trimmed.startsWith('<') || trimmed.startsWith('<?xml')) {
            res.status(422).json({ error: 'Yanıt geçerli HTML değil' });
            return;
        }

        const dom = new JSDOM(html, { url });
        const reader = new Readability(dom.window.document);
        const article = reader.parse();

        if (!article || !article.textContent || article.textContent.trim().length < 50) {
            res.status(422).json({ error: 'Haber metni çıkarılamadı' });
            return;
        }

        // Metni paragraflara böl, gereksiz boşlukları temizle
        const paragraphs = article.textContent
            .split(/\n{2,}/)
            .map((p: string) => p.replace(/\s+/g, ' ').trim())
            .filter((p: string) => p.length > 0);

        res.status(200).json({
            title: article.title,
            content: paragraphs.join('\n\n'),
            excerpt: article.excerpt,
            byline: article.byline,
            siteName: article.siteName,
        });
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Bilinmeyen hata';
        console.error(`[Article API] Hata: ${url} — ${message}`);
        res.status(500).json({ error: message });
    }
}
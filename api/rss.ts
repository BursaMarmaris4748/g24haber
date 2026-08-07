import type { VercelRequest, VercelResponse } from '@vercel/node';
import { fetchUrl } from './_fetch';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    // CORS — Vercel deploy URL'sine izin ver
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    const { url } = req.query;

    if (!url || typeof url !== 'string') {
        res.status(400).json({ error: 'url parametresi gerekli' });
        return;
    }

    // Sadece http/https protokolüne izin ver
    if (!/^https?:\/\//i.test(url)) {
        res.status(400).json({ error: 'Geçersiz URL' });
        return;
    }

    try {
        const xmlText = await fetchUrl(url);

        // XML mi kontrol et
        const trimmed = xmlText.trim();
        const isXml =
            trimmed.startsWith('<?xml') ||
            trimmed.startsWith('<rss') ||
            trimmed.includes('<channel>') ||
            trimmed.includes('<feed');

        if (!isXml) {
            res.status(422).json({ error: 'Yanıt geçerli XML değil' });
            return;
        }

        res.setHeader('Content-Type', 'text/xml; charset=utf-8');
        res.status(200).send(xmlText);
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Bilinmeyen hata';
        console.error(`[RSS API] Hata: ${url} — ${message}`);
        res.status(500).json({ error: message });
    }
}

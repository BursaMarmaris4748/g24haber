import type { VercelRequest, VercelResponse } from '@vercel/node';
import https from 'https';
import http from 'http';
import { URL } from 'url';

// 10 saniye timeout
const TIMEOUT_MS = 10000;

function fetchUrl(targetUrl: string): Promise<string> {
    return new Promise((resolve, reject) => {
        const parsed = new URL(targetUrl);
        const lib = parsed.protocol === 'https:' ? https : http;

        const req = lib.get(
            {
                hostname: parsed.hostname,
                path: parsed.pathname + parsed.search,
                headers: {
                    'User-Agent':
                        'Mozilla/5.0 (compatible; G24HaberBot/1.0; +https://g24haber.vercel.app)',
                    Accept: 'application/rss+xml, application/xml, text/xml, */*',
                },
                timeout: TIMEOUT_MS,
            },
            (res) => {
                // 301/302 yönlendirme desteği (en fazla 3 hop)
                if (
                    res.statusCode &&
                    res.statusCode >= 300 &&
                    res.statusCode < 400 &&
                    res.headers.location
                ) {
                    fetchUrl(res.headers.location).then(resolve).catch(reject);
                    return;
                }

                if (!res.statusCode || res.statusCode < 200 || res.statusCode >= 400) {
                    reject(new Error(`HTTP ${res.statusCode}`));
                    return;
                }

                const chunks: Buffer[] = [];
                res.on('data', (chunk: Buffer) => chunks.push(chunk));
                res.on('end', () => {
                    // Charset tespiti — bazı Türk siteler ISO-8859-9 kullanır
                    const contentType = res.headers['content-type'] ?? '';
                    const isLatin = /iso-8859-9|windows-1254/i.test(contentType);
                    const raw = Buffer.concat(chunks);
                    const text = isLatin
                        ? raw.toString('latin1')
                        : raw.toString('utf-8');
                    resolve(text);
                });
                res.on('error', reject);
            }
        );

        req.on('timeout', () => {
            req.destroy();
            reject(new Error('Timeout'));
        });
        req.on('error', reject);
    });
}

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

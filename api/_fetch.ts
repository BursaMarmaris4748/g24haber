import https from 'https';
import http from 'http';
import { URL } from 'url';

// 10 saniye timeout
const TIMEOUT_MS = 10000;

/**
 * URL'den içerik çeker. 301/302 yönlendirmeleri takip eder,
 * charset tespiti yapar (ISO-8859-9 / windows-1254 Türk siteleri için).
 */
export function fetchUrl(targetUrl: string): Promise<string> {
    return new Promise((resolve, reject) => {
        const parsed = new URL(targetUrl);
        const lib = parsed.protocol === 'https:' ? https : http;

        const req = lib.get(
            {
                hostname: parsed.hostname,
                path: parsed.pathname + parsed.search,
                headers: {
                    'User-Agent':
                        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
                    Accept:
                        'text/html, application/xhtml+xml, application/rss+xml, application/xml, text/xml, */*',
                    'Accept-Language': 'tr-TR,tr;q=0.9,en;q=0.8',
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
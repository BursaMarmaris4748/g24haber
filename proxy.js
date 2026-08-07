import express from 'express';
import cors from 'cors';
import axios from 'axios';
import { JSDOM } from 'jsdom';
import { Readability } from '@mozilla/readability';

const app = express();
const PORT = 3001;

// Enable CORS for our frontend
app.use(cors());

app.get('/article', async (req, res) => {
    const articleUrl = req.query.url;

    if (!articleUrl || typeof articleUrl !== 'string') {
        return res.status(400).send('URL parameter is required');
    }

    try {
        const response = await axios.get(articleUrl, {
            responseType: 'arraybuffer',
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': 'text/html, application/xhtml+xml, */*',
                'Accept-Language': 'tr-TR,tr;q=0.9,en;q=0.8'
            },
            timeout: 10000
        });

        // Charset tespiti — bazı Türk siteler ISO-8859-9 kullanır
        const contentType = response.headers['content-type'] || '';
        const isLatin = /iso-8859-9|windows-1254/i.test(contentType);
        const raw = Buffer.from(response.data);
        const html = isLatin ? raw.toString('latin1') : raw.toString('utf-8');

        // Readability ile ana metni çıkar
        const dom = new JSDOM(html, { url: articleUrl });
        const reader = new Readability(dom.window.document);
        const article = reader.parse();

        if (!article || !article.textContent || article.textContent.trim().length < 50) {
            return res.status(422).json({ error: 'Haber metni çıkarılamadı' });
        }

        const paragraphs = article.textContent
            .split(/\n{2,}/)
            .map((p) => p.replace(/\s+/g, ' ').trim())
            .filter((p) => p.length > 0);

        res.json({
            title: article.title,
            content: paragraphs.join('\n\n'),
            excerpt: article.excerpt,
            byline: article.byline,
            siteName: article.siteName,
        });
    } catch (error) {
        console.error(`Local Proxy Error fetching article ${articleUrl}:`, error.message);
        res.status(500).json({ error: error.message });
    }
});

app.get('/rss', async (req, res) => {
    const feedUrl = req.query.url;

    if (!feedUrl || typeof feedUrl !== 'string') {
        return res.status(400).send('URL parameter is required');
    }

    try {
        const response = await axios.get(feedUrl, {
            responseType: 'arraybuffer', // Some Turkish sites use ISO-8859-9, let browser decode if needed, but we'll send raw
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': 'application/rss+xml, application/xml, text/xml, */*'
            },
            timeout: 8000
        });

        // Forward exactly what the RSS server sent
        res.set('Content-Type', response.headers['content-type'] || 'text/xml');
        res.send(response.data);
    } catch (error) {
        console.error(`Local Proxy Error fetching ${feedUrl}:`, error.message);
        res.status(500).send(`Error fetching feed: ${error.message}`);
    }
});

app.listen(PORT, () => {
    console.log(`G24 Haber RSS Proxy Server running on http://localhost:${PORT}`);
});

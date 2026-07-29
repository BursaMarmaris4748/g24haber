import express from 'express';
import cors from 'cors';
import axios from 'axios';

const app = express();
const PORT = 3001;

// Enable CORS for our frontend
app.use(cors());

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

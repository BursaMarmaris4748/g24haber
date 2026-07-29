/**
 * Her kategori için birden fazla güvenilir RSS kaynağı.
 * Kaynak listesi: https://github.com/bakinazik/rss
 *
 * Tercih kriterleri:
 * - Büyük Türk medya kuruluşları (daha stabil)
 * - WordPress /feed/ pattern (standart XML)
 * - allorigins / corsproxy ile erişilebilir olanlar
 *
 * Her kategoride 3 kaynak var — biri başarısız olursa
 * diğerleri devreye girer (NewsContext'te Promise.allSettled kullanılıyor).
 */

export interface RssFeedConfig {
    category: string;
    url: string;
    label: string;
}

export const rssFeeds: RssFeedConfig[] = [
    // ── Gündem ─────────────────────────────────────────────────────────
    {
        category: 'Gündem',
        url: 'https://www.trthaber.com/sondakika.rss',
        label: 'TRT Haber',
    },
    {
        category: 'Gündem',
        url: 'https://www.ntv.com.tr/gundem.rss',
        label: 'NTV',
    },
    {
        category: 'Gündem',
        url: 'https://www.sozcu.com.tr/feeds-rss-category-gundem',
        label: 'Sözcü',
    },

    // ── Dünya ──────────────────────────────────────────────────────────
    {
        category: 'Dünya',
        url: 'https://feeds.bbci.co.uk/turkce/rss.xml',
        label: 'BBC Türkçe',
    },
    {
        category: 'Dünya',
        url: 'https://rss.dw.com/rdf/rss-tur-all',
        label: 'DW Türkçe',
    },
    {
        category: 'Dünya',
        url: 'https://www.indyturk.com/rss.xml',
        label: 'Independent Türkçe',
    },

    // ── Ekonomi ────────────────────────────────────────────────────────
    {
        category: 'Ekonomi',
        url: 'https://www.bloomberght.com/rss',
        label: 'Bloomberg HT',
    },
    {
        category: 'Ekonomi',
        url: 'https://www.ntv.com.tr/ekonomi.rss',
        label: 'NTV Ekonomi',
    },
    {
        category: 'Ekonomi',
        url: 'https://www.sozcu.com.tr/feeds-rss-category-ekonomi',
        label: 'Sözcü Ekonomi',
    },

    // ── Spor ───────────────────────────────────────────────────────────
    {
        category: 'Spor',
        url: 'https://www.ntvspor.net/rss/anasayfa',
        label: 'NTV Spor',
    },
    {
        category: 'Spor',
        url: 'https://www.fotomac.com.tr/rss/anasayfa.xml',
        label: 'Fotomaç',
    },
    {
        category: 'Spor',
        url: 'https://www.sozcu.com.tr/feeds-rss-category-spor',
        label: 'Sözcü Spor',
    },

    // ── Teknoloji ──────────────────────────────────────────────────────
    {
        category: 'Teknoloji',
        url: 'https://www.webtekno.com/rss.xml',
        label: 'Webtekno',
    },
    {
        category: 'Teknoloji',
        url: 'https://shiftdelete.net/feed',
        label: 'ShiftDelete',
    },
    {
        category: 'Teknoloji',
        url: 'https://www.donanimhaber.com/rss/tum/',
        label: 'Donanım Haber',
    },

    // ── Yaşam ──────────────────────────────────────────────────────────
    {
        category: 'Yaşam',
        url: 'https://www.ntv.com.tr/yasam.rss',
        label: 'NTV Yaşam',
    },
    {
        category: 'Yaşam',
        url: 'https://www.sozcu.com.tr/feeds-rss-category-yasam',
        label: 'Sözcü Yaşam',
    },
    {
        category: 'Yaşam',
        url: 'https://www.elele.com.tr/export/rss',
        label: 'Elele',
    },

    // ── Ankara ─────────────────────────────────────────────────────────
    // Ankara için Türkiye geneli haber kaynakları + TRT
    {
        category: 'Ankara',
        url: 'https://www.aa.com.tr/tr/rss/default?cat=guncel',
        label: 'Anadolu Ajansı',
    },
    {
        category: 'Ankara',
        url: 'https://www.sabah.com.tr/rss/gundem.xml',
        label: 'Sabah',
    },
    {
        category: 'Ankara',
        url: 'https://www.haberturk.com/rss',
        label: 'Habertürk',
    },
];

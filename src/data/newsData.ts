import type { NewsItem, VideoItem, PhotoItem, InfographicItem, Category } from '@/types/news';

export const categories: Category[] = [
  { id: '1', name: 'Gündem', slug: 'gundem' },
  { id: '2', name: 'Dünya', slug: 'dunya' },
  { id: '3', name: 'Ekonomi', slug: 'ekonomi' },
  { id: '4', name: 'Spor', slug: 'spor' },
  { id: '5', name: 'Teknoloji', slug: 'teknoloji' },
  { id: '6', name: 'Sağlık', slug: 'saglik' },
  { id: '7', name: 'Kültür', slug: 'kultur' },
];

export const mainNews: NewsItem = {
  id: '1',
  title: "Cumhurbaşkanı Erdoğan: 'Çevre bilinci, vatan bilincidir'",
  summary: 'Cumhurbaşkanı Recep Tayyip Erdoğan, İstanbul\'da düzenlenen çevre zirvesinde önemli açıklamalarda bulundu.',
  image: 'https://iasbh.tmgrup.com.tr/bd5b12/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/terorsuz-turkiyede-yeni-donem-basliyor-1771539838997.jpg',
  category: 'Gündem',
  author: 'G24 Haber',
  publishedAt: '2026-02-21T10:30:00',
  isLive: true,
  readTime: '3 dk',
  slug: 'cumhurbaskani-erdogan-cevre-bilinci-vatan-bilincidir',
  content: `Cumhurbaşkanı Recep Tayyip Erdoğan, İstanbul'da düzenlenen Uluslararası Çevre Zirvesi'nde önemli açıklamalarda bulundu. Erdoğan, çevre bilincinin bir vatan bilinci olduğunu vurgulayarak, sürdürülebilir kalkınma hedeflerine olan bağlılığını yineledi.\n\nZirvenin açılış konuşmasında Erdoğan, "Çevre bilinci, vatan bilincidir. Topraklarımızı, sularımızı, havamızı korumak en temel görevimizdir" dedi. Cumhurbaşkanı, Türkiye'nin son yıllarda çevre alanında attığı adımları sıralayarak, yenilenebilir enerji yatırımlarının hız kazandığını belirtti.\n\nErdoğan ayrıca gençlere seslenerek, gelecek nesillere yaşanabilir bir dünya bırakmanın sorumluluğunun herkesin omuzlarında olduğunu ifade etti. Zirveye 50'den fazla ülkeden temsilciler katıldı.\n\nTürkiye'nin 2053 net sıfır emisyon hedefine ulaşmak için kapsamlı bir yol haritası hazırladığını açıklayan Erdoğan, enerji verimliliği ve yeşil dönüşüm projelerine ayrılan bütçenin artırılacağını müjdeledi.`,
};

export const sideNews: NewsItem[] = [
  {
    id: '2',
    title: "Meteoroloji'den 5 il için fırtına uyarısı",
    summary: 'Meteoroloji Genel Müdürlüğü, yarın için 5 ilde fırtına beklendiğini açıkladı.',
    image: 'https://image.cnnturk.com/i/cnnturk/75/740x416/685ec4d1324c5db2dacfa01a.jpg',
    category: 'Gündem',
    publishedAt: '2026-02-21T09:15:00',
    readTime: '2 dk',
    slug: 'meteorolojiden-5-il-icin-firtina-uyarisi',
  },
  {
    id: '3',
    title: 'Benzin ve motorin fiyatlarında yeni düzenleme',
    summary: 'EPDK, akaryakıt fiyatlarında yeni bir düzenlemeye gitti.',
    image: 'https://img.ekonomim.com/rcman/Cw480h270q95gc/storage/files/images/2026/01/31/borsa-istanbulda-marj-nedir-1yfi_cover.jpg',
    category: 'Ekonomi',
    publishedAt: '2026-02-21T08:45:00',
    readTime: '2 dk',
    slug: 'benzin-motorin-fiyatlarinda-yeni-duzenleme',
  },
  {
    id: '4',
    title: "Dünya Kupası'nda çeyrek final heyecanı",
    summary: 'Dünya Kupası çeyrek final maçları bugün başlıyor.',
    image: 'https://cdn.fotospor.com/wp-content/uploads/2026/02/21/21022026005223_4349177_0_52.jpg',
    category: 'Spor',
    publishedAt: '2026-02-21T07:30:00',
    readTime: '4 dk',
    slug: 'dunya-kupasinda-ceyrek-final-heyecani',
  },
];

export const mostReadNews: NewsItem[] = [
  {
    id: '5',
    title: 'ABD-İran gerilimi tırmanıyor: İşte 7 olası senaryo',
    image: 'https://iasbh.tmgrup.com.tr/18ec9b/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/abd-irana-saldirirsa-neler-olacak-iste-7-olasi-senaryo-1771575780734.jpg',
    category: 'Dünya',
    publishedAt: '2026-02-21T06:00:00',
    slug: 'abd-iran-gerilimi-7-olası-senaryo',
  },
  {
    id: '6',
    title: 'Borsa İstanbul günü yükselişle tamamladı',
    image: 'https://image.cnnturk.com/i/cnnturk/75/740x416/685ec4d1324c5db2dacfa01a.jpg',
    category: 'Ekonomi',
    publishedAt: '2026-02-20T18:30:00',
    slug: 'borsa-istanbul-yukselis',
  },
  {
    id: '7',
    title: 'Fenerbahçe transferde dev rakip çıktı',
    image: 'https://image.fanatik.com.tr/i/fanatik/75/740x555/6998ac7db81f90591846782a.jpg',
    category: 'Spor',
    publishedAt: '2026-02-20T16:00:00',
    slug: 'fenerbahce-transfer-rakip',
  },
  {
    id: '8',
    title: 'Yapay zeka teknolojisinde yeni dönem başlıyor',
    image: 'https://img.ekonomim.com/rcman/Cw480h270q95gc/storage/files/images/2026/01/31/borsa-istanbulda-marj-nedir-1yfi_cover.jpg',
    category: 'Teknoloji',
    publishedAt: '2026-02-20T14:00:00',
    slug: 'yapay-zeka-yeni-donem',
  },
  {
    id: '9',
    title: 'Sağlık hizmetlerinde memnuniyet arttı',
    image: 'https://iasbh.tmgrup.com.tr/bd5b12/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/terorsuz-turkiyede-yeni-donem-basliyor-1771539838997.jpg',
    category: 'Sağlık',
    publishedAt: '2026-02-20T12:00:00',
    slug: 'saglik-hizmetleri-memnuniyet',
  },
];

export const agendaNews: NewsItem[] = [
  {
    id: '10',
    title: 'Hakan Fidan\'dan ABD\'de önemli temaslar',
    summary: 'Dışişleri Bakanı Hakan Fidan, ABD ziyaretinde önemli görüşmeler gerçekleştirdi.',
    image: 'https://iasbh.tmgrup.com.tr/bd5b12/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/terorsuz-turkiyede-yeni-donem-basliyor-1771539838997.jpg',
    category: 'Gündem',
    publishedAt: '2026-02-21T09:00:00',
    readTime: '3 dk',
    slug: 'hakan-fidan-abd-temaslar',
  },
  {
    id: '11',
    title: 'Cumhurbaşkanı Erdoğan İstanbul\'da iftar programına katıldı',
    summary: 'Cumhurbaşkanı Erdoğan, İstanbul\'da düzenlenen iftar programında vatandaşlarla bir araya geldi.',
    image: 'https://iasbh.tmgrup.com.tr/18ec9b/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/abd-irana-saldirirsa-neler-olacak-iste-7-olasi-senaryo-1771575780734.jpg',
    category: 'Gündem',
    publishedAt: '2026-02-21T08:30:00',
    readTime: '2 dk',
    slug: 'erdogan-istanbul-iftar',
  },
  {
    id: '12',
    title: 'Trump, mahkemenin \'tarife\' kararını \'by-pass\' etti',
    summary: 'ABD Başkanı Trump, federal mahkemenin tarife kararını göz ardı etti.',
    image: 'https://iasbh.tmgrup.com.tr/18ec9b/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/abd-irana-saldirirsa-neler-olacak-iste-7-olasi-senaryo-1771575780734.jpg',
    category: 'Dünya',
    publishedAt: '2026-02-21T07:00:00',
    readTime: '4 dk',
    slug: 'trump-mahkeme-tarife-karar',
  },
  {
    id: '13',
    title: 'Ankara\'da DEAŞ ve FETÖ operasyonu: 10 gözaltı',
    summary: 'Ankara Emniyet Müdürlüğü, DEAŞ ve FETÖ operasyonunda 10 kişiyi gözaltına aldı.',
    image: 'https://iasbh.tmgrup.com.tr/bd5b12/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/terorsuz-turkiyede-yeni-donem-basliyor-1771539838997.jpg',
    category: 'Gündem',
    publishedAt: '2026-02-21T06:30:00',
    readTime: '2 dk',
    slug: 'ankara-deas-feto-operasyonu',
  },
  {
    id: '14',
    title: 'NASA\'nın Ay roketi için kritik yakıt testi',
    summary: 'NASA, Artemis programı kapsamında Ay roketi için kritik bir yakıt testi gerçekleştirdi.',
    image: 'https://img.ekonomim.com/rcman/Cw480h270q95gc/storage/files/images/2026/01/31/borsa-istanbulda-marj-nedir-1yfi_cover.jpg',
    category: 'Teknoloji',
    publishedAt: '2026-02-20T20:00:00',
    readTime: '5 dk',
    slug: 'nasa-ay-roket-yakit-testi',
  },
  {
    id: '15',
    title: 'Galatasaray\'da flaş ayrılık kararı',
    summary: 'Galatasaray\'da bir oyuncu ile yollar ayrıldı.',
    image: 'https://cdn.fotospor.com/wp-content/uploads/2026/02/21/21022026005223_4349177_0_52.jpg',
    category: 'Spor',
    publishedAt: '2026-02-20T19:00:00',
    readTime: '2 dk',
    slug: 'galatasaray-ayrilik-karari',
  },
];

export const videos: VideoItem[] = [
  {
    id: '1',
    title: 'Cumhurbaşkanı Erdoğan İstanbul\'da bir ailenin iftar sofrasına konuk oldu',
    thumbnail: 'https://iasbh.tmgrup.com.tr/bd5b12/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/terorsuz-turkiyede-yeni-donem-basliyor-1771539838997.jpg',
    duration: '2:45',
    views: '125K',
    publishedAt: '2026-02-21',
    slug: 'erdogan-istanbul-iftar-video',
  },
  {
    id: '2',
    title: 'KIZILELMA testleri başarıyla geçiyor',
    thumbnail: 'https://iasbh.tmgrup.com.tr/18ec9b/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/abd-irana-saldirirsa-neler-olacak-iste-7-olasi-senaryo-1771575780734.jpg',
    duration: '3:20',
    views: '89K',
    publishedAt: '2026-02-20',
    slug: 'kizilelma-test-video',
  },
  {
    id: '3',
    title: 'Fırtına sahil yolunu bastı: Dev dalgalar oluştu',
    thumbnail: 'https://image.cnnturk.com/i/cnnturk/75/740x416/685ec4d1324c5db2dacfa01a.jpg',
    duration: '1:30',
    views: '234K',
    publishedAt: '2026-02-20',
    slug: 'firtina-sahil-yolu-video',
  },
  {
    id: '4',
    title: 'Sahura mehter marşıyla uyandılar',
    thumbnail: 'https://cdn.fotospor.com/wp-content/uploads/2026/02/21/21022026005223_4349177_0_52.jpg',
    duration: '4:15',
    views: '67K',
    publishedAt: '2026-02-19',
    slug: 'sahur-mehter-marşi-video',
  },
];

export const photos: PhotoItem[] = [
  {
    id: '1',
    title: 'Bosna Savaşı\'nda hayatları kurtaran geçit: Umut Tüneli',
    image: 'https://iasbh.tmgrup.com.tr/bd5b12/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/terorsuz-turkiyede-yeni-donem-basliyor-1771539838997.jpg',
    photographer: 'G24 Fotoğraf',
    slug: 'bosna-savasi-umut-tuneli',
  },
  {
    id: '2',
    title: 'Erzurum\'da Kutsal Emanetler ve Vakıf Eserleri Sergisi açıldı',
    image: 'https://iasbh.tmgrup.com.tr/18ec9b/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/abd-irana-saldirirsa-neler-olacak-iste-7-olasi-senaryo-1771575780734.jpg',
    photographer: 'G24 Fotoğraf',
    slug: 'erzurum-kutsal-emanetler-sergi',
  },
  {
    id: '3',
    title: 'İstanbul\'da kar yağışı etkili oldu',
    image: 'https://image.cnnturk.com/i/cnnturk/75/740x416/685ec4d1324c5db2dacfa01a.jpg',
    photographer: 'G24 Fotoğraf',
    slug: 'istanbul-kar-yagisi',
  },
  {
    id: '4',
    title: 'Ramazan ayının ilk iftarı',
    image: 'https://cdn.fotospor.com/wp-content/uploads/2026/02/21/21022026005223_4349177_0_52.jpg',
    photographer: 'G24 Fotoğraf',
    slug: 'ramazan-ilk-iftar',
  },
];

export const infographics: InfographicItem[] = [
  {
    id: '1',
    title: 'SAĞLIK HİZMETLERİNDE MEMNUNİYET ARTTI',
    image: 'https://img.ekonomim.com/rcman/Cw480h270q95gc/storage/files/images/2026/01/31/borsa-istanbulda-marj-nedir-1yfi_cover.jpg',
    description: 'Sağlık hizmetlerinde vatandaş memnuniyeti son 5 yılda %35 arttı.',
    slug: 'saglik-hizmetleri-memnuniyet',
  },
  {
    id: '2',
    title: '2025\'in en iyi haber videolarını sen seç',
    image: 'https://image.fanatik.com.tr/i/fanatik/75/740x555/6998ac7db81f90591846782a.jpg',
    description: 'Yılın en çok izlenen haber videoları oylamaya açıldı.',
    slug: '2025-en-iyi-haber-videolari',
  },
];

export const worldNews: NewsItem[] = [
  {
    id: '16',
    title: 'ABD-İran gerilimi tırmanıyor: İşte 7 olası senaryo',
    image: 'https://iasbh.tmgrup.com.tr/18ec9b/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/abd-irana-saldirirsa-neler-olacak-iste-7-olasi-senaryo-1771575780734.jpg',
    category: 'Dünya',
    publishedAt: '2026-02-21T08:00:00',
    slug: 'abd-iran-gerilimi-senaryolar',
  },
  {
    id: '17',
    title: 'Avrupa Birliği\'nden yaptırım kararı',
    image: 'https://image.cnnturk.com/i/cnnturk/75/740x416/685ec4d1324c5db2dacfa01a.jpg',
    category: 'Dünya',
    publishedAt: '2026-02-21T06:00:00',
    slug: 'ab-yaptirim-karari',
  },
  {
    id: '18',
    title: 'Çin\'den ekonomik büyüme açıklaması',
    image: 'https://img.ekonomim.com/rcman/Cw480h270q95gc/storage/files/images/2026/01/31/borsa-istanbulda-marj-nedir-1yfi_cover.jpg',
    category: 'Dünya',
    publishedAt: '2026-02-20T22:00:00',
    slug: 'cin-ekonomik-buyume',
  },
  {
    id: '19',
    title: 'Rusya-Ukrayna savaşında yeni gelişme',
    image: 'https://iasbh.tmgrup.com.tr/bd5b12/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/terorsuz-turkiyede-yeni-donem-basliyor-1771539838997.jpg',
    category: 'Dünya',
    publishedAt: '2026-02-20T20:00:00',
    slug: 'rusya-ukrayna-yeni-gelisme',
  },
];

export const ankaraNews: NewsItem[] = [
  {
    id: '20',
    title: 'Ankara\'da DEAŞ ve FETÖ operasyonu: 10 gözaltı',
    image: 'https://iasbh.tmgrup.com.tr/bd5b12/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/terorsuz-turkiyede-yeni-donem-basliyor-1771539838997.jpg',
    category: 'Gündem',
    publishedAt: '2026-02-21T09:30:00',
    slug: 'ankara-deas-feto-operasyon',
  },
  {
    id: '21',
    title: 'Başkentte trafik düzenlemesi',
    image: 'https://image.cnnturk.com/i/cnnturk/75/740x416/685ec4d1324c5db2dacfa01a.jpg',
    category: 'Gündem',
    publishedAt: '2026-02-21T07:00:00',
    slug: 'ankara-trafik-duzenleme',
  },
  {
    id: '22',
    title: 'Ankara Büyükşehir\'den yeni proje',
    image: 'https://iasbh.tmgrup.com.tr/18ec9b/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/abd-irana-saldirirsa-neler-olacak-iste-7-olasi-senaryo-1771575780734.jpg',
    category: 'Gündem',
    publishedAt: '2026-02-20T18:00:00',
    slug: 'ankara-buyuksehir-yeni-proje',
  },
  {
    id: '23',
    title: 'Ankara\'da iftar çadırları kuruldu',
    image: 'https://cdn.fotospor.com/wp-content/uploads/2026/02/21/21022026005223_4349177_0_52.jpg',
    category: 'Gündem',
    publishedAt: '2026-02-20T16:00:00',
    slug: 'ankara-iftar-cadirlari',
  },
];

export const sportNews: NewsItem[] = [
  {
    id: '24',
    title: 'Fenerbahçe transferde dev rakip çıktı',
    image: 'https://image.fanatik.com.tr/i/fanatik/75/740x555/6998ac7db81f90591846782a.jpg',
    category: 'Spor',
    publishedAt: '2026-02-21T10:00:00',
    slug: 'fenerbahce-transfer-rakip',
  },
  {
    id: '25',
    title: 'Galatasaray\'da flaş ayrılık kararı',
    image: 'https://cdn.fotospor.com/wp-content/uploads/2026/02/21/21022026005223_4349177_0_52.jpg',
    category: 'Spor',
    publishedAt: '2026-02-21T08:00:00',
    slug: 'galatasaray-flas-ayrilik',
  },
  {
    id: '26',
    title: 'Beşiktaş\'ta yeni teknik direktör arayışı',
    image: 'https://image.fanatik.com.tr/i/fanatik/75/740x555/6998ac7db81f90591846782a.jpg',
    category: 'Spor',
    publishedAt: '2026-02-20T20:00:00',
    slug: 'besiktas-teknik-direktor',
  },
];

export const techNews: NewsItem[] = [
  {
    id: '27',
    title: 'Yapay zeka teknolojisinde yeni dönem başlıyor',
    image: 'https://img.ekonomim.com/rcman/Cw480h270q95gc/storage/files/images/2026/01/31/borsa-istanbulda-marj-nedir-1yfi_cover.jpg',
    category: 'Teknoloji',
    publishedAt: '2026-02-21T09:00:00',
    slug: 'yapay-zeka-yeni-donem',
  },
  {
    id: '28',
    title: 'NASA\'nın Ay roketi için kritik yakıt testi',
    image: 'https://iasbh.tmgrup.com.tr/bd5b12/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/terorsuz-turkiyede-yeni-donem-basliyor-1771539838997.jpg',
    category: 'Teknoloji',
    publishedAt: '2026-02-21T07:00:00',
    slug: 'nasa-ay-roket-test',
  },
  {
    id: '29',
    title: 'Apple\'dan yeni ürün lansmanı',
    image: 'https://image.cnnturk.com/i/cnnturk/75/740x416/685ec4d1324c5db2dacfa01a.jpg',
    category: 'Teknoloji',
    publishedAt: '2026-02-20T19:00:00',
    slug: 'apple-yeni-urun-lansmani',
  },
];

export const breakingNews = [
  "Cumhurbaşkanı Erdoğan: 'Çevre bilinci, vatan bilincidir'",
  "Meteoroloji'den 5 il için fırtına uyarısı",
  "Borsa İstanbul günü yükselişle tamamladı",
  "ABD-İran gerilimi tırmanıyor",
];

export const ekonomiNews: NewsItem[] = [
  {
    id: '30',
    title: 'Benzin ve motorin fiyatlarında yeni düzenleme',
    summary: 'EPDK, akaryakıt fiyatlarında yeni bir düzenlemeye gitti.',
    image: 'https://img.ekonomim.com/rcman/Cw480h270q95gc/storage/files/images/2026/01/31/borsa-istanbulda-marj-nedir-1yfi_cover.jpg',
    category: 'Ekonomi',
    publishedAt: '2026-02-21T08:45:00',
    readTime: '3 dk',
    slug: 'benzin-motorin-fiyat-duzenleme',
  },
  {
    id: '31',
    title: 'Borsa İstanbul günü yükselişle tamamladı',
    summary: 'BIST 100 endeksi güçlü alımlarla günü yükselişle kapattı.',
    image: 'https://image.cnnturk.com/i/cnnturk/75/740x416/685ec4d1324c5db2dacfa01a.jpg',
    category: 'Ekonomi',
    publishedAt: '2026-02-20T18:30:00',
    readTime: '2 dk',
    slug: 'borsa-istanbul-yukselis-gunluk',
  },
  {
    id: '32',
    title: 'Döviz kurlarında son durum ve piyasa analizleri',
    summary: 'Dolar ve euro karşısında TL\'nin performansı masaya yatırıldı.',
    image: 'https://iasbh.tmgrup.com.tr/18ec9b/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/abd-irana-saldirirsa-neler-olacak-iste-7-olasi-senaryo-1771575780734.jpg',
    category: 'Ekonomi',
    publishedAt: '2026-02-20T16:00:00',
    readTime: '4 dk',
    slug: 'doviz-kurlari-piyasa-analiz',
  },
  {
    id: '33',
    title: 'Merkez Bankası faiz kararını açıkladı',
    summary: 'TCMB, politika faiz oranında beklenen kararını açıkladı.',
    image: 'https://iasbh.tmgrup.com.tr/bd5b12/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/terorsuz-turkiyede-yeni-donem-basliyor-1771539838997.jpg',
    category: 'Ekonomi',
    publishedAt: '2026-02-20T14:00:00',
    readTime: '3 dk',
    slug: 'merkez-bankasi-faiz-karar',
  },
];

export const yasamNews: NewsItem[] = [
  {
    id: '34',
    title: 'İstanbul\'da baharın müjdecisi erguvan çiçekleri açtı',
    summary: 'Boğaz kıyılarında erguvan ağaçları çiçek açarak kente renk kattı.',
    image: 'https://image.cnnturk.com/i/cnnturk/75/740x416/685ec4d1324c5db2dacfa01a.jpg',
    category: 'Yaşam',
    publishedAt: '2026-02-22T10:00:00',
    readTime: '2 dk',
    slug: 'istanbul-erguvan-cicekleri',
  },
  {
    id: '35',
    title: 'Ramazan sofralarının vazgeçilmezi: Pide ve çeşitleri',
    summary: 'Ramazan ayının en sevilen lezzetleri ve pide tarifleri.',
    image: 'https://iasbh.tmgrup.com.tr/bd5b12/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/terorsuz-turkiyede-yeni-donem-basliyor-1771539838997.jpg',
    category: 'Yaşam',
    publishedAt: '2026-02-21T15:00:00',
    readTime: '5 dk',
    slug: 'ramazan-pide-cesitleri',
  },
  {
    id: '36',
    title: 'Uzmanlardan sağlıklı uyku için 10 altın kural',
    summary: 'Kaliteli uyku için dikkat edilmesi gereken önemli noktalar.',
    image: 'https://img.ekonomim.com/rcman/Cw480h270q95gc/storage/files/images/2026/01/31/borsa-istanbulda-marj-nedir-1yfi_cover.jpg',
    category: 'Yaşam',
    publishedAt: '2026-02-21T12:00:00',
    readTime: '4 dk',
    slug: 'saglikli-uyku-10-altin-kural',
  },
  {
    id: '37',
    title: 'Yürüyüş yapmanın beyin sağlığına faydaları araştırıldı',
    summary: 'Bilim insanları düzenli yürüyüşün beyin fonksiyonlarını geliştirdiğini ortaya koydu.',
    image: 'https://iasbh.tmgrup.com.tr/18ec9b/752/640/0/0/752/640?u=https://isbh.tmgrup.com.tr/sbh/2026/02/20/abd-irana-saldirirsa-neler-olacak-iste-7-olasi-senaryo-1771575780734.jpg',
    category: 'Yaşam',
    publishedAt: '2026-02-20T09:00:00',
    readTime: '3 dk',
    slug: 'yuruyus-beyin-sagligi',
  },
];

// Helper: gather all news items into a single array
export function getAllNewsItems(): NewsItem[] {
  return [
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
  ];
}

// Helper: find a news item by slug
export function getNewsBySlug(slug: string): NewsItem | undefined {
  return getAllNewsItems().find((item) => item.slug === slug);
}

// Helper: get news items by category name
export function getNewsByCategory(category: string): NewsItem[] {
  return getAllNewsItems().filter((item) => item.category === category);
}


import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, Clock, Share2, Bookmark, ExternalLink,
  Facebook, Twitter, Tag, AlertCircle, Eye, ChevronRight,
  Volume2, VolumeX, Home,
} from 'lucide-react';
import { useNews } from '@/context/NewsContext';
import type { NewsItem } from '@/types/news';
import { formatDate, timeSince } from '@/utils/dateUtils';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

// ─── Tepki çubuğu ─────────────────────────────────────────────────────────
const REACTIONS = [
  { key: 'like',      emoji: '👍', label: 'Beğendim'    },
  { key: 'dislike',   emoji: '👎', label: 'Beğenmedim'  },
  { key: 'angry',     emoji: '😡', label: 'Kızgınım'    },
  { key: 'sad',       emoji: '😢', label: 'Üzgünüm'     },
  { key: 'surprised', emoji: '😮', label: 'Şaşırdım'    },
];

function ReactionBar({ slug }: { slug: string }) {
  const key = `g24-r-${slug}`;
  const [counts, setCounts] = useState<Record<string, number>>(() => {
    try { return JSON.parse(localStorage.getItem(key + '-c') ?? '{}'); }
    catch { return {}; }
  });
  const [selected, setSelected] = useState<string | null>(
    () => localStorage.getItem(key + '-s')
  );
  const [done, setDone] = useState(false);

  const react = (k: string) => {
    if (selected === k) return;
    const n = { ...counts };
    if (selected) n[selected] = Math.max(0, (n[selected] ?? 0) - 1);
    n[k] = (n[k] ?? 0) + 1;
    setCounts(n);
    setSelected(k);
    localStorage.setItem(key + '-c', JSON.stringify(n));
    localStorage.setItem(key + '-s', k);
    setDone(true);
    setTimeout(() => setDone(false), 2500);
  };

  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <div className="mt-8 pt-6 border-t border-border/50">
      <p className="text-sm font-semibold text-foreground mb-4">Bu haber hakkında ne düşünüyorsunuz?</p>
      <div className="flex items-center gap-2">
        {REACTIONS.map((r) => {
          const active = selected === r.key;
          const pct = total > 0 ? Math.round(((counts[r.key] ?? 0) / total) * 100) : 0;
          return (
            <button
              key={r.key}
              onClick={() => react(r.key)}
              title={r.label}
              className={`flex flex-col items-center gap-1 px-3 py-2.5 rounded-xl border transition-all duration-200 ${
                active
                  ? 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800 scale-110 shadow-sm'
                  : 'bg-muted/40 border-transparent hover:bg-muted hover:-translate-y-0.5'
              }`}
            >
              <span className={`text-xl transition-transform ${active ? 'scale-125' : ''}`}>{r.emoji}</span>
              <span className={`text-[10px] font-bold tabular-nums ${active ? 'text-red-600' : 'text-muted-foreground'}`}>
                {active ? `${pct}%` : (counts[r.key] ?? 0)}
              </span>
            </button>
          );
        })}
      </div>
      {done && (
        <p className="mt-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
          ✓ Tepkiniz alındı
        </p>
      )}
    </div>
  );
}

// ─── Ana bileşen ──────────────────────────────────────────────────────────
export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { getBySlug, publishedNews } = useNews();
  const article = slug ? getBySlug(slug) : undefined;

  const [saved,    setSaved]    = useState(false);
  const [copied,   setCopied]   = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [readPct,  setReadPct]  = useState(0);

  // Okuma ilerleme çubuğu
  useEffect(() => {
    const fn = () => {
      const el = document.documentElement;
      setReadPct((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100);
    };
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // Sayfa değişince TTS durdur
  useEffect(() => () => { window.speechSynthesis.cancel(); }, []);

  // Kaydet
  useEffect(() => {
    const saved_slugs: string[] = JSON.parse(localStorage.getItem('g24-saved') ?? '[]');
    setSaved(saved_slugs.includes(slug ?? ''));
  }, [slug]);

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 pt-20">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-red-950/30 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <h1 className="text-3xl font-black text-foreground mb-2">404</h1>
          <p className="text-muted-foreground mb-6">Bu haber bulunamadı veya kaldırılmış olabilir.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-bold rounded-xl transition-colors"
          >
            <ArrowLeft size={15} /> Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    );
  }

  const related = publishedNews
    .filter((n: NewsItem) => n.category === article.category && n.slug !== article.slug)
    .slice(0, 5);

  // İçerik: RSS haberleri için özet göster + kaynağa yönlendir
  const hasFullContent = article.content && article.content.length > 300;
  const bodyParagraphs = hasFullContent
    ? (article.content ?? '').split(/\n\n+/).filter(Boolean)
    : (article.summary ?? '').split(/\n\n+/).filter(Boolean);

  // Paylaş
  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard erişim hatası */
    }
  };

  // Kaydet
  const toggleSave = () => {
    const arr: string[] = JSON.parse(localStorage.getItem('g24-saved') ?? '[]');
    const idx = arr.indexOf(slug ?? '');
    if (idx > -1) { arr.splice(idx, 1); setSaved(false); }
    else           { arr.push(slug ?? ''); setSaved(true); }
    localStorage.setItem('g24-saved', JSON.stringify(arr));
  };

  // TTS
  const handleTTS = () => {
    const synth = window.speechSynthesis;
    if (speaking) { synth.cancel(); setSpeaking(false); return; }
    const text = `${article.title}. ${article.summary ?? ''}`;
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = 'tr-TR';
    utt.rate = 0.95;
    const v = synth.getVoices().find(v => v.lang.startsWith('tr'));
    if (v) utt.voice = v;
    utt.onend = () => setSpeaking(false);
    synth.speak(utt);
    setSpeaking(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Okuma ilerleme çubuğu */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-red-600 z-[100] transition-all duration-100 rounded-r-full"
        style={{ width: `${readPct}%` }}
      />

      {/* Geri butonu */}
      <div className="fixed top-[60px] left-4 z-40 hidden lg:block">
        <Link
          to="/"
          className="flex items-center gap-1.5 text-[12px] font-semibold text-muted-foreground hover:text-foreground bg-background/80 backdrop-blur border border-border/50 px-3 py-1.5 rounded-full shadow-sm transition-colors"
        >
          <ArrowLeft size={13} /> Geri
        </Link>
      </div>

      {/* ── Hero görsel ──────────────────────────────────────────────── */}
      <div className="relative w-full h-[42vh] md:h-[52vh] lg:h-[58vh] overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/20 to-transparent" />

        {/* Hero içi — kategori + breadcrumb */}
        <div className="absolute bottom-0 inset-x-0 px-4 sm:px-6 lg:px-8 pb-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 text-[11px] text-white/60 mb-3">
              <Link to="/" className="hover:text-white transition-colors flex items-center gap-1">
                <Home size={11} /> Ana Sayfa
              </Link>
              <ChevronRight size={10} />
              <Link to={`/kategori/${article.category.toLowerCase()}`} className="hover:text-white transition-colors">
                {article.category}
              </Link>
              <ChevronRight size={10} />
              <span className="text-white/40 line-clamp-1 max-w-[200px]">{article.title.slice(0, 40)}…</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── İçerik alanı ─────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">

          {/* Sol: Makale */}
          <article className="lg:col-span-8">

            {/* Başlık kartı */}
            <div className="bg-background rounded-2xl border border-border/40 shadow-sm p-5 md:p-7 mb-6">
              {/* Kategori + zaman */}
              <div className="flex items-center gap-2.5 mb-4">
                <Link
                  to={`/kategori/${article.category.toLowerCase()}`}
                  className="bg-red-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-md hover:bg-red-700 transition-colors uppercase tracking-wide"
                >
                  {article.category}
                </Link>
                {article.isLive && (
                  <span className="flex items-center gap-1 bg-red-100 dark:bg-red-950/40 text-red-600 text-[11px] font-bold px-2 py-1 rounded-md animate-pulse">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600" /> CANLI
                  </span>
                )}
                <span className="text-[11px] text-muted-foreground flex items-center gap-1 ml-auto">
                  <Clock size={11} /> {timeSince(article.publishedAt)}
                </span>
              </div>

              {/* Başlık */}
              <h1 className="text-xl md:text-2xl lg:text-3xl font-black text-foreground leading-tight mb-3">
                {article.title}
              </h1>

              {/* Özet */}
              {article.summary && (
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed border-l-2 border-red-500 pl-3">
                  {article.summary}
                </p>
              )}
            </div>

            {/* Meta + aksiyonlar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 px-1">
              {/* Yazar + tarih */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white text-xs font-black shrink-0">
                  {(article.author ?? 'G')[0].toUpperCase()}
                </div>
                <div>
                  <p className="text-[13px] font-bold text-foreground leading-none">
                    {article.author ?? 'G24 Haber'}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-0.5" title={formatDate(article.publishedAt)}>
                    {formatDate(article.publishedAt)}
                  </p>
                </div>
              </div>

              {/* Aksiyon butonları */}
              <div className="flex items-center gap-1.5">
                {/* TTS */}
                <button
                  onClick={handleTTS}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold border transition-colors ${
                    speaking
                      ? 'bg-red-50 border-red-200 text-red-600 dark:bg-red-950/30 dark:border-red-800'
                      : 'border-border/50 text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                  title={speaking ? 'Durdur' : 'Sesli dinle'}
                >
                  {speaking ? <VolumeX size={13} /> : <Volume2 size={13} />}
                  <span className="hidden sm:inline">{speaking ? 'Durdur' : 'Dinle'}</span>
                </button>

                {/* Kaydet */}
                <button
                  onClick={toggleSave}
                  className={`p-2 rounded-lg border transition-colors ${
                    saved
                      ? 'bg-amber-50 border-amber-200 text-amber-600 dark:bg-amber-950/30 dark:border-amber-800'
                      : 'border-border/50 text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                  title={saved ? 'Kaydedildi' : 'Kaydet'}
                >
                  <Bookmark size={14} fill={saved ? 'currentColor' : 'none'} />
                </button>

                {/* Paylaş */}
                <button
                  onClick={handleShare}
                  className="p-2 rounded-lg border border-border/50 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  title="Linki kopyala"
                >
                  <Share2 size={14} />
                </button>
                {copied && (
                  <span className="text-[11px] text-emerald-600 font-semibold">Kopyalandı!</span>
                )}

                {/* Sosyal */}
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(window.location.href)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-border/50 text-muted-foreground hover:text-sky-500 hover:border-sky-200 hover:bg-sky-50 dark:hover:bg-sky-950/20 transition-colors"
                  title="Twitter'da paylaş"
                >
                  <Twitter size={14} />
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-border/50 text-muted-foreground hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors"
                  title="Facebook'ta paylaş"
                >
                  <Facebook size={14} />
                </a>
              </div>
            </div>

            {/* ── Haber içeriği ─────────────────────────────────── */}
            <div className="bg-background rounded-2xl border border-border/40 shadow-sm p-5 md:p-7 mb-6">

              {/* Görsel (tekrar, büyük) */}
              <div className="rounded-xl overflow-hidden mb-6 bg-muted">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-auto max-h-[400px] object-cover"
                />
              </div>

              {/* İçerik paragrafları */}
              {hasFullContent ? (
                <div className="prose prose-base dark:prose-invert max-w-none">
                  {/<[a-z][\s\S]*>/i.test(article.content ?? '') ? (
                    <div
                      className="text-foreground/80 leading-relaxed [&>p]:mb-4 [&>h2]:font-bold [&>h2]:text-lg [&>h2]:mt-6 [&>h2]:mb-2 [&>ul]:list-disc [&>ul]:pl-5 [&>ul>li]:mb-1"
                      dangerouslySetInnerHTML={{ __html: article.content ?? '' }}
                    />
                  ) : (
                    bodyParagraphs.map((p, i) => (
                      <p key={i} className="text-foreground/80 text-base leading-relaxed mb-4">
                        {p}
                      </p>
                    ))
                  )}
                </div>
              ) : (
                /* RSS haberi — tam içerik yok, özet + kaynak yönlendirme */
                <div>
                  <div className="flex items-start gap-2 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/50 rounded-xl p-4 mb-5">
                    <Eye size={16} className="text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[13px] font-semibold text-amber-800 dark:text-amber-400">Özet Gösteriliyor</p>
                      <p className="text-[12px] text-amber-700/80 dark:text-amber-500/80 mt-0.5">
                        Bu haber RSS feed'inden alınmıştır. Tam içeriği okumak için kaynağa gidin.
                      </p>
                    </div>
                  </div>

                  {bodyParagraphs.map((p, i) => (
                    <p key={i} className="text-foreground/80 text-base leading-relaxed mb-4">
                      {p}
                    </p>
                  ))}

                  {/* Kaynağa git butonu */}
                  {article.content && (
                    <a
                      href={
                        // content alanında link saklıyorsa onu kullan
                        article.content.startsWith('http') ? article.content : '#'
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-bold rounded-xl transition-colors shadow-sm"
                    >
                      <ExternalLink size={15} />
                      Haberin Tamamını {article.author ?? 'Kaynakta'} Oku
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Etiketler */}
            <div className="flex flex-wrap items-center gap-2 mb-6 px-1">
              <span className="text-[12px] font-semibold text-muted-foreground flex items-center gap-1">
                <Tag size={12} /> Etiketler:
              </span>
              {[article.category, 'Türkiye', 'Güncel'].map(tag => (
                <span
                  key={tag}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-full border border-border/60 text-muted-foreground hover:text-foreground hover:border-border transition-colors cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Tepki çubuğu */}
            <ReactionBar slug={article.slug} />
          </article>

          {/* ── Sidebar ───────────────────────────────────────────────── */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-5">

              {/* İlgili haberler */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1 h-5 bg-red-600 rounded-full" />
                  <h3 className="text-[13px] font-black text-foreground uppercase tracking-widest">
                    İlgili Haberler
                  </h3>
                </div>

                <div className="space-y-2">
                  {related.length > 0 ? related.map((news: NewsItem, i) => (
                    <Link
                      key={news.id}
                      to={`/haber/${news.slug}`}
                      className="group flex gap-3 p-2.5 rounded-xl border border-border/40 hover:border-border/80 hover:bg-muted/40 transition-all duration-200"
                    >
                      {/* Sıra */}
                      <span className={`text-sm font-black tabular-nums shrink-0 mt-0.5 ${
                        i === 0 ? 'text-red-500' : i === 1 ? 'text-orange-400' : 'text-muted-foreground/40'
                      }`}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {/* Resim */}
                      <div className="shrink-0 w-16 h-12 rounded-lg overflow-hidden bg-muted">
                        <img
                          src={news.image}
                          alt={news.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
                        />
                      </div>
                      {/* Metin */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] font-bold text-foreground line-clamp-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors leading-snug">
                          {news.title}
                        </p>
                        <span className="text-[10px] text-muted-foreground flex items-center gap-1 mt-1">
                          <Clock size={9} /> {timeSince(news.publishedAt)}
                        </span>
                      </div>
                    </Link>
                  )) : (
                    <p className="text-[13px] text-muted-foreground py-4 text-center">
                      İlgili haber bulunamadı
                    </p>
                  )}
                </div>
              </div>

              <Separator className="bg-border/40" />

              {/* Kategori sayfasına git */}
              <Link
                to={`/kategori/${article.category.toLowerCase()}`}
                className="flex items-center justify-between px-4 py-3 rounded-xl border border-border/50 hover:border-red-500/40 hover:bg-red-50/30 dark:hover:bg-red-950/10 transition-all duration-200 group"
              >
                <div>
                  <p className="text-[11px] text-muted-foreground font-medium">Tüm haberler</p>
                  <p className="text-[13px] font-bold text-foreground group-hover:text-red-600 transition-colors">
                    {article.category} →
                  </p>
                </div>
                <Badge className="bg-red-600 text-white border-0 text-[10px]">
                  {article.category}
                </Badge>
              </Link>

              {/* Ana sayfaya dön */}
              <Link
                to="/"
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-border/50 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <Home size={14} /> Ana Sayfaya Dön
              </Link>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}

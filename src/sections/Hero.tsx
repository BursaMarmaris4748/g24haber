import { Link } from 'react-router-dom';
import { useNews } from '@/context/NewsContext';
import { decodeHTML } from '@/utils/textUtils';
import { timeSince } from '@/utils/dateUtils';
import { useState, useEffect, useCallback } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { ChevronLeft, ChevronRight, Clock, ArrowRight, Flame } from 'lucide-react';

export default function Hero() {
  const { publishedNews } = useNews();
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [animating, setAnimating] = useState(false);

  const carousel = publishedNews.slice(0, 5);
  const sidebar  = publishedNews.slice(5, 9);

  const goTo = useCallback((idx: number) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((idx + carousel.length) % carousel.length);
      setAnimating(false);
    }, 200);
  }, [animating, carousel.length]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    if (carousel.length <= 1 || isPaused) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [carousel.length, isPaused, next]);

  if (carousel.length === 0) {
    return (
      <section className="py-4 lg:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-8">
              <Skeleton className="h-[460px] rounded-2xl w-full" />
            </div>
            <div className="lg:col-span-4 space-y-3">
              <Skeleton className="h-7 w-36 rounded-lg" />
              {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-[96px] rounded-xl w-full" />)}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const active = carousel[current];

  return (
    <section className="py-4 lg:py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5">

          {/* ── Sol: Ana carousel ─────────────────────────────────────── */}
          <div
            className="lg:col-span-8 relative group/c select-none"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <Link
              to={`/haber/${active.slug}`}
              className="block rounded-2xl overflow-hidden relative h-[320px] md:h-[420px] lg:h-[480px] bg-slate-950 shadow-lg"
            >
              {/* Resimler */}
              {carousel.map((n, i) => (
                <img
                  key={n.id}
                  src={n.image}
                  alt={decodeHTML(n.title)}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                    i === current ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}

              {/* Gradyan */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />

              {/* İçerik */}
              <div
                className={`absolute inset-x-0 bottom-0 p-5 md:p-7 lg:p-8 transition-opacity duration-300 ${
                  animating ? 'opacity-0' : 'opacity-100'
                }`}
              >
                {/* Kategori + zaman */}
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="bg-red-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">
                    {active.category}
                  </span>
                  <span className="text-white/50 text-[11px] flex items-center gap-1">
                    <Clock size={11} />
                    {timeSince(active.publishedAt)}
                  </span>
                  {active.author && active.author !== 'G24 Haber' && (
                    <span className="text-white/40 text-[11px] hidden sm:block">{active.author}</span>
                  )}
                </div>

                {/* Başlık */}
                <h1 className="text-xl md:text-2xl lg:text-[28px] xl:text-[32px] font-black text-white leading-[1.15] mb-2.5 max-w-2xl drop-shadow-sm">
                  {decodeHTML(active.title)}
                </h1>

                {/* Özet */}
                {active.summary && (
                  <p className="text-white/60 text-sm leading-relaxed line-clamp-2 mb-4 max-w-xl hidden md:block">
                    {decodeHTML(active.summary)}
                  </p>
                )}

                {/* CTA */}
                <span className="inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm font-semibold transition-colors">
                  Haberi Oku <ArrowRight size={14} />
                </span>
              </div>
            </Link>

            {/* Ok butonları */}
            {carousel.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.preventDefault(); prev(); }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur text-white flex items-center justify-center opacity-0 group-hover/c:opacity-100 transition-opacity shadow-lg"
                  aria-label="Önceki"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={(e) => { e.preventDefault(); next(); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur text-white flex items-center justify-center opacity-0 group-hover/c:opacity-100 transition-opacity shadow-lg"
                  aria-label="Sonraki"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}

            {/* Dot + progress indikatör */}
            {carousel.length > 1 && (
              <div className="absolute bottom-4 left-5 md:left-7 lg:left-8 z-10 flex items-center gap-1.5">
                {carousel.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.preventDefault(); goTo(i); }}
                    className={`rounded-full transition-all duration-300 ${
                      i === current
                        ? 'w-6 h-1.5 bg-red-500'
                        : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/60'
                    }`}
                    aria-label={`Slayt ${i + 1}`}
                  />
                ))}
              </div>
            )}

            {/* Sıra sayacı */}
            {carousel.length > 1 && (
              <div className="absolute top-4 right-4 z-10 bg-black/50 backdrop-blur text-white text-[11px] font-bold px-2.5 py-1 rounded-full tabular-nums">
                {current + 1} / {carousel.length}
              </div>
            )}
          </div>

          {/* ── Sağ: Öne Çıkanlar ─────────────────────────────────────── */}
          <aside className="lg:col-span-4 flex flex-col gap-3">

            {/* Başlık */}
            <div className="flex items-center gap-2">
              <div className="w-1 h-5 bg-red-600 rounded-full" />
              <Flame size={14} className="text-red-500" />
              <h2 className="text-[13px] font-black text-foreground uppercase tracking-widest">
                Öne Çıkanlar
              </h2>
            </div>

            {/* Kartlar */}
            <div className="flex flex-col gap-2.5">
              {sidebar.map((news, idx) => (
                <Link
                  key={news.id}
                  to={`/haber/${news.slug}`}
                  className="group flex items-stretch gap-3 rounded-xl overflow-hidden bg-muted/40 hover:bg-muted/80 dark:bg-slate-900/60 dark:hover:bg-slate-800/80 border border-border/40 hover:border-border/80 transition-all duration-200 p-2.5"
                >
                  {/* Sıra numarası */}
                  <div className="shrink-0 w-7 flex flex-col items-center justify-start pt-0.5">
                    <span className={`text-sm font-black tabular-nums leading-none ${
                      idx === 0 ? 'text-red-500' : idx === 1 ? 'text-orange-400' : 'text-muted-foreground/50'
                    }`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Resim */}
                  <div className="shrink-0 w-[72px] h-[56px] rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-800">
                    <img
                      src={news.image}
                      alt={decodeHTML(news.title)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Metin */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                    <p className="text-[12px] font-bold text-foreground leading-snug line-clamp-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                      {decodeHTML(news.title)}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-semibold text-red-500/80 uppercase tracking-wide">
                        {news.category}
                      </span>
                      <span className="text-[10px] text-muted-foreground/50 flex items-center gap-0.5">
                        <Clock size={9} />
                        {timeSince(news.publishedAt)}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Tümünü gör */}
            <Link
              to="/kategori/gundem"
              className="flex items-center justify-center gap-1.5 mt-auto py-2.5 rounded-xl border border-border/60 hover:border-red-500/40 text-[12px] font-semibold text-muted-foreground hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50/50 dark:hover:bg-red-950/20 transition-all duration-200"
            >
              Tüm Haberleri Gör
              <ArrowRight size={13} />
            </Link>
          </aside>

        </div>
      </div>
    </section>
  );
}

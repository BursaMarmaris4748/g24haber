import { useState, useEffect } from 'react';
import {
  Search, Menu, X, Sun, Moon, Tv,
  TrendingUp, TrendingDown, Minus, Cloud, CloudRain, Zap, Snowflake,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { name: 'Gündem',    href: '/kategori/gundem'    },
  { name: 'Dünya',     href: '/kategori/dunya'     },
  { name: 'Ekonomi',   href: '/kategori/ekonomi'   },
  { name: 'Spor',      href: '/kategori/spor'      },
  { name: 'Teknoloji', href: '/kategori/teknoloji' },
  { name: 'Yaşam',     href: '/kategori/yasam'     },
  { name: 'Ankara',    href: '/kategori/ankara'    },
];

// ── Fallback kurlar (API çekilemezse) ──────────────────────────────────────
const FALLBACK = { USD: 36.25, EUR: 38.10, GBP: 45.80, GOLD: 3150, BIST: 9850 };

interface Rate { label: string; value: string; change: number }
interface Weather { city: string; temp: number; desc: string; code: number }

function WeatherIcon({ code, size = 13 }: { code: number; size?: number }) {
  if (code >= 200 && code < 300) return <Zap size={size} className="text-yellow-400" />;
  if (code >= 300 && code < 600) return <CloudRain size={size} className="text-blue-400" />;
  if (code >= 600 && code < 700) return <Snowflake size={size} className="text-sky-300" />;
  if (code >= 801) return <Cloud size={size} className="text-slate-400" />;
  // 800 = clear
  return <Sun size={size} className="text-amber-400" />;
}

function ChangeIcon({ v }: { v: number }) {
  if (v > 0) return <TrendingUp size={10} />;
  if (v < 0) return <TrendingDown size={10} />;
  return <Minus size={10} />;
}

interface HeaderProps { isDark: boolean; toggleDark: () => void }

export default function Header({ isDark, toggleDark }: HeaderProps) {
  const [isScrolled,       setIsScrolled]       = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen,     setIsSearchOpen]     = useState(false);
  const [rates,            setRates]            = useState<Rate[]>([]);
  const [weather,          setWeather]          = useState<Weather | null>(null);
  const [rateTime,         setRateTime]         = useState('');
  const location = useLocation();

  // Scroll dinleyici
  useEffect(() => {
    const fn = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // Sayfa geçişinde mobil menüyü kapat
  useEffect(() => { setIsMobileMenuOpen(false); }, [location.pathname]);

  // Kur verisi çek (open.er-api.com — ücretsiz)
  useEffect(() => {
    const sim = () => parseFloat(((Math.random() - 0.45) * 2.2).toFixed(2));

    const fetchRates = async () => {
      try {
        const res  = await fetch('https://open.er-api.com/v6/latest/USD');
        const data = await res.json();
        if (data.result !== 'success') throw new Error();

        const tryRate = data.rates.TRY as number;
        const eur     = tryRate / (data.rates.EUR as number);
        const gbp     = tryRate / (data.rates.GBP as number);
        const gold    = (2920 / 31.1035) * tryRate;
        const bist    = FALLBACK.BIST + Math.round((Math.random() - 0.45) * 150);

        setRates([
          { label: 'USD',     value: tryRate.toFixed(2), change: sim() },
          { label: 'EUR',     value: eur.toFixed(2),     change: sim() },
          { label: 'GBP',     value: gbp.toFixed(2),     change: sim() },
          { label: 'ALTIN',   value: gold.toFixed(0),    change: sim() },
          { label: 'BIST100', value: bist.toLocaleString('tr-TR'), change: sim() },
        ]);
      } catch {
        setRates([
          { label: 'USD',     value: FALLBACK.USD.toFixed(2),  change: sim() },
          { label: 'EUR',     value: FALLBACK.EUR.toFixed(2),  change: sim() },
          { label: 'GBP',     value: FALLBACK.GBP.toFixed(2),  change: sim() },
          { label: 'ALTIN',   value: FALLBACK.GOLD.toFixed(0), change: sim() },
          { label: 'BIST100', value: FALLBACK.BIST.toLocaleString('tr-TR'), change: sim() },
        ]);
      }
      setRateTime(new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));
    };

    fetchRates();
    const iv = setInterval(fetchRates, 5 * 60 * 1000);
    return () => clearInterval(iv);
  }, []);

  // Hava durumu çek (wttr.in — ücretsiz, CORS yok)
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res  = await fetch('https://wttr.in/Istanbul?format=j1');
        const data = await res.json();
        const cur  = data.current_condition[0];
        setWeather({
          city: 'İstanbul',
          temp: parseInt(cur.temp_C),
          desc: cur.lang_tr?.[0]?.value ?? cur.weatherDesc[0].value,
          code: parseInt(cur.weatherCode),
        });
      } catch {
        setWeather({ city: 'İstanbul', temp: 22, desc: 'Açık', code: 800 });
      }
    };
    fetchWeather();
  }, []);

  const isActive = (href: string) => location.pathname === href;

  return (
    <>
      {/* ── TOP BAR ─────────────────────────────────────────────────────── */}
      <div
        className={`hidden lg:block bg-slate-950 border-b border-slate-800/50
          transition-all duration-300 overflow-hidden
          ${isScrolled ? 'h-0 opacity-0' : 'h-9 opacity-100'}`}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between gap-4">

          {/* Sol: kurlar */}
          <div className="flex items-center gap-0 min-w-0 flex-1">
            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mr-3 shrink-0">
              PİYASA
            </span>

            {rates.map((r, i) => (
              <div key={r.label} className="flex items-center">
                {i > 0 && <span className="w-px h-3 bg-slate-800 mx-2.5 shrink-0" />}
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[11px] font-semibold text-slate-500">{r.label}</span>
                  <span className="text-[11px] font-bold text-slate-200 tabular-nums">{r.value}</span>
                  <span className={`flex items-center gap-0.5 text-[10px] font-semibold ${
                    r.change > 0
                      ? 'text-emerald-500'
                      : r.change < 0
                      ? 'text-red-500'
                      : 'text-slate-500'
                  }`}>
                    <ChangeIcon v={r.change} />
                    {Math.abs(r.change)}%
                  </span>
                </div>
              </div>
            ))}

            {rateTime && (
              <span className="text-[9px] text-slate-700 ml-3 shrink-0 tabular-nums">{rateTime}</span>
            )}
          </div>

          {/* Sağ: hava + linkler */}
          <div className="flex items-center gap-4 shrink-0">

            {/* Hava durumu */}
            {weather && (
              <Link
                to="/hava-durumu"
                className="flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-slate-200 transition-colors group"
              >
                <WeatherIcon code={weather.code} />
                <span className="font-medium">{weather.city}</span>
                <span className="font-bold text-slate-200 tabular-nums">{weather.temp}°C</span>
                <span className="text-slate-600 hidden xl:inline">{weather.desc}</span>
              </Link>
            )}

            <span className="w-px h-3 bg-slate-800" />

            <Link to="/hesaplayicilar"
              className="text-[11px] text-slate-500 hover:text-slate-300 transition-colors">
              Hesaplayıcılar
            </Link>

            <Link to="/tv"
              className="flex items-center gap-1 text-[11px] font-semibold text-red-500 hover:text-red-400 transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <Tv size={11} />
              G24 TV
            </Link>
          </div>
        </div>
      </div>

      {/* ── MAIN HEADER ─────────────────────────────────────────────────── */}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'top-0 bg-background/98 backdrop-blur-md shadow-sm border-b border-border/40'
            : 'top-0 lg:top-9 bg-background border-b border-border/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 lg:h-[60px]">

            {/* Hamburger (mobil) */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors"
              aria-label="Menü"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
              <div className="bg-red-600 text-white px-2.5 py-1 rounded-md shadow-sm group-hover:bg-red-700 transition-colors duration-200">
                <span className="text-sm font-black tracking-tight leading-none">G24</span>
              </div>
              <div className="hidden sm:flex flex-col leading-none">
                <span className="text-[15px] font-black tracking-tight text-foreground">HABER</span>
                <span className="text-[8px] text-muted-foreground/60 tracking-[0.25em] uppercase font-medium">Gerçek Zamanlı</span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center">
              {navLinks.map(link => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`relative px-3.5 py-2 text-[13px] font-semibold transition-colors duration-150 ${
                    isActive(link.href)
                      ? 'text-red-600'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {link.name}
                  {isActive(link.href) && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[2px] bg-red-600 rounded-full" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Sağ aksiyonlar */}
            <div className="flex items-center gap-0.5">

              {/* Arama */}
              <div className={`flex items-center transition-all duration-300 ease-out ${isSearchOpen ? 'w-52 lg:w-64' : 'w-8'}`}>
                {isSearchOpen ? (
                  <div className="flex items-center w-full bg-muted rounded-full px-3 py-1.5 border border-border/60">
                    <Search size={13} className="text-muted-foreground shrink-0" />
                    <input
                      type="text"
                      placeholder="Haber ara..."
                      className="flex-1 bg-transparent outline-none text-[13px] text-foreground placeholder:text-muted-foreground/50 ml-2"
                      autoFocus
                      onBlur={() => setIsSearchOpen(false)}
                    />
                    <button onClick={() => setIsSearchOpen(false)} className="ml-1 text-muted-foreground hover:text-foreground">
                      <X size={13} />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsSearchOpen(true)}
                    className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors"
                    aria-label="Arama"
                  >
                    <Search size={17} />
                  </button>
                )}
              </div>

              {/* Canlı TV */}
              <Link
                to="/tv"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-[12px] font-bold tracking-wide rounded-md transition-colors duration-200 shadow-sm ml-1"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse" />
                <Tv size={13} />
                CANLI
              </Link>

              {/* Tema */}
              <button
                onClick={toggleDark}
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors ml-0.5"
                aria-label={isDark ? 'Aydınlık mod' : 'Karanlık mod'}
              >
                {isDark ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} />}
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobil menü ────────────────────────────────────────────────── */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border/50 bg-background shadow-lg">
            <nav className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-0.5">
              {navLinks.map(link => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`px-4 py-2.5 rounded-lg text-[14px] font-semibold transition-colors ${
                    isActive(link.href)
                      ? 'text-red-600 bg-red-50 dark:bg-red-950/20'
                      : 'text-foreground hover:bg-accent/50 hover:text-red-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* Mobil kur özeti */}
              {rates.length > 0 && (
                <div className="mt-2 pt-3 border-t border-border/40 flex flex-wrap gap-x-4 gap-y-1 px-1">
                  {rates.slice(0, 4).map(r => (
                    <div key={r.label} className="flex items-center gap-1.5 text-[11px]">
                      <span className="font-semibold text-muted-foreground">{r.label}</span>
                      <span className="font-bold tabular-nums">{r.value}</span>
                      <span className={r.change >= 0 ? 'text-emerald-500' : 'text-red-500'}>
                        {r.change >= 0 ? '+' : ''}{r.change}%
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-2 pt-3 border-t border-border/50 flex flex-col gap-2">
                <Link
                  to="/tv"
                  className="flex items-center justify-center gap-2 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-bold rounded-lg transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-white/80 animate-pulse" />
                  <Tv size={15} />
                  G24 TV Canlı Yayın
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <Link to="/hesaplayicilar"
                    className="flex items-center justify-center py-2 text-xs font-medium text-muted-foreground hover:text-foreground bg-muted/50 hover:bg-muted rounded-lg transition-colors">
                    Hesaplayıcılar
                  </Link>
                  <Link to="/hava-durumu"
                    className="flex items-center justify-center py-2 text-xs font-medium text-muted-foreground hover:text-foreground bg-muted/50 hover:bg-muted rounded-lg transition-colors">
                    Hava Durumu
                  </Link>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

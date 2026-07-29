import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    ChevronRight, Clock,
    LineChart, Landmark, ShieldCheck, Coins, Globe2, Briefcase,
    ArrowLeft, TrendingUp, Calculator, Trophy, User
} from 'lucide-react';
import { useNews } from '@/context/NewsContext';
import { decodeHTML } from '@/utils/textUtils';
import Header from './Header';
import Footer from './Footer';
import FinanceTicker from './FinanceTicker';
import SportsTicker from './SportsTicker';
import AdSlot from './AdSlot';
import type { NewsItem } from '@/types/news';
import { timeSince } from '@/utils/dateUtils';

const categoryConfig: Record<string, { name: string; color: string; gradient: string; description: string }> = {
    gundem: {
        name: 'Gündem',
        color: 'bg-red-600',
        gradient: 'from-red-600 to-rose-700',
        description: 'Türkiye ve dünyadan son dakika gelişmeleri, siyaset haberleri ve güncel olaylar',
    },
    dunya: {
        name: 'Dünya',
        color: 'bg-blue-600',
        gradient: 'from-blue-600 to-indigo-700',
        description: 'Uluslararası ilişkiler, küresel gelişmeler ve dünya haberleri',
    },
    ekonomi: {
        name: 'Ekonomi',
        color: 'bg-emerald-600',
        gradient: 'from-emerald-600 to-teal-700',
        description: 'Piyasalar, borsa, döviz kurları, finans ve ekonomi haberleri',
    },
    spor: {
        name: 'Spor',
        color: 'bg-orange-600',
        gradient: 'from-orange-600 to-amber-700',
        description: 'Futbol, basketbol, voleybol ve tüm spor dallarından haberler',
    },
    teknoloji: {
        name: 'Teknoloji',
        color: 'bg-purple-600',
        gradient: 'from-purple-600 to-violet-700',
        description: 'Yapay zeka, yazılım, donanım ve dijital dünya haberleri',
    },
    yasam: {
        name: 'Yaşam',
        color: 'bg-pink-600',
        gradient: 'from-pink-600 to-rose-600',
        description: 'Sağlık, kültür, seyahat, yemek ve yaşam tarzı haberleri',
    },
};

export default function CategoryPage({ isDark, toggleDark }: { isDark: boolean; toggleDark: () => void }) {
    const { slug } = useParams<{ slug: string }>();
    const { getByCategory, publishedNews } = useNews();

    const config = slug ? categoryConfig[slug] : undefined;

    if (!config || !slug) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900">
                <div className="text-center">
                    <h1 className="text-6xl font-bold text-gray-200 dark:text-gray-700 mb-4">404</h1>
                    <p className="text-gray-500 dark:text-gray-400 mb-6">Bu kategori bulunamadı</p>
                    <Link to="/" className="text-red-600 hover:text-red-700 font-semibold text-sm">
                        <ArrowLeft size={14} className="inline mr-1" />
                        Ana Sayfaya Dön
                    </Link>
                </div>
            </div>
        );
    }

    const newsItems = getByCategory(config.name);
    const isEkonomi = slug === 'ekonomi';

    // Grouping for Ekonomi with Monochromatic Icons
    const ekonomiConfig = [
        { id: 'piyasalar', name: 'Piyasalar', icon: LineChart },
        { id: 'bankacilik', name: 'Bankacılık', icon: Landmark },
        { id: 'merkez-bankasi', name: 'Merkez Bankası', icon: ShieldCheck },
        { id: 'kripto', name: 'Kripto', icon: Coins },
        { id: 'kuresel-ekonomi', name: 'Küresel Ekonomi', icon: Globe2 },
        { id: 'sirket-haberleri', name: 'Şirket Haberleri', icon: Briefcase },
    ];

    const groupedNews = isEkonomi ? ekonomiConfig.reduce((acc, sub) => {
        acc[sub.id] = newsItems.filter(n =>
            n.subCategory === sub.name ||
            n.subCategory?.includes(sub.name)
        );
        return acc;
    }, {} as Record<string, NewsItem[]>) : null;

    const generalNews = isEkonomi
        ? newsItems.filter(n => !n.subCategory || !ekonomiConfig.some(sc => n.subCategory === sc.name || n.subCategory?.includes(sc.name)))
        : newsItems;

    const featuredPool = generalNews.length > 0 ? generalNews : (isEkonomi ? Object.values(groupedNews || {}).flat() : []);
    const carouselNews = featuredPool.slice(0, 5);
    const restOfGeneral = generalNews.slice(carouselNews.length);

    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        if (carouselNews.length <= 1) return;
        const timer = setInterval(() => {
            setCurrentSlide((prev: number) => (prev + 1) % carouselNews.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [carouselNews.length]);

    const activeNews = carouselNews[currentSlide];

    const trending = publishedNews
        .filter((n) => n.category !== config.name)
        .slice(0, 5);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 80; // Adjust for sticky nav
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-slate-950">
            <Header isDark={isDark} toggleDark={toggleDark} />

            {/* Compact & Elegant Hero Banner */}
            <section className={`pt-24 pb-12 relative overflow-hidden bg-gradient-to-br ${config.gradient}`}>
                <div className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-white/60 text-[10px] font-bold uppercase tracking-[0.2em]">
                                <Link to="/" className="hover:text-white transition-colors">Ana Sayfa</Link>
                                <ChevronRight size={10} className="text-white/40" />
                                <span className="text-white/90">{config.name}</span>
                            </div>

                            <div className="flex items-center gap-4">
                                <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-none">
                                    {config.name}
                                </h1>
                                <span className="hidden md:flex h-8 w-px bg-white/20 self-center" />
                                <div className="hidden md:flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    <span className="text-white text-[10px] font-black uppercase tracking-widest leading-none">
                                        {newsItems.length} HABER
                                    </span>
                                </div>
                            </div>

                            <p className="text-white/70 text-sm md:text-base max-w-2xl font-medium leading-relaxed">
                                {config.description}
                            </p>
                        </div>

                        {/* Calculations Tool Link - Only for Ekonomi */}
                        {isEkonomi && (
                            <div className="flex flex-col sm:flex-row items-center gap-3">
                                <Link
                                    to="/ekonomi/hesaplama-araclari"
                                    className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-2xl border border-white/20 transition-all font-black text-xs uppercase tracking-widest group shadow-xl shadow-black/5"
                                >
                                    <Calculator size={18} className="group-hover:rotate-12 transition-transform" />
                                    <span>Hesaplama Araçları</span>
                                    <ChevronRight size={14} />
                                </Link>

                                <div className="hidden lg:flex items-center gap-2 bg-black/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    <span className="text-white/80 text-[10px] font-bold uppercase tracking-widest leading-none">CANLI VERİ</span>
                                </div>
                            </div>
                        )}

                        {/* Match Center Link - Only for Spor */}
                        {slug === 'spor' && (
                            <div className="flex flex-col sm:flex-row items-center gap-3">
                                <Link
                                    to="/spor/mac-merkezi"
                                    className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-2xl border border-white/20 transition-all font-black text-xs uppercase tracking-widest group shadow-xl shadow-black/5"
                                >
                                    <Trophy size={18} className="group-hover:rotate-12 transition-transform" />
                                    <span>Maç Merkezi</span>
                                    <ChevronRight size={14} />
                                </Link>

                                <div className="hidden lg:flex items-center gap-2 bg-black/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                                    <span className="text-white/80 text-[10px] font-bold uppercase tracking-widest leading-none">CANLI SKOR</span>
                                </div>
                            </div>
                        )}

                        <div className="md:hidden flex items-center gap-2">
                            <span className="bg-white/10 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-lg border border-white/10">
                                {newsItems.length} Haber Mevcut
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {slug === 'spor' && <SportsTicker />}

            {isEkonomi && (
                <>
                    <div className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800">
                        <FinanceTicker />
                    </div>

                    {/* Sub-Navigation Bar */}
                    <div className="sticky top-16 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 hidden md:block">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="flex items-center gap-6 py-3 overflow-x-auto no-scrollbar">
                                {ekonomiConfig.filter(sc => sc.id !== 'hesaplama-araclari').map((sub) => (
                                    <button
                                        key={sub.id}
                                        onClick={() => scrollToSection(sub.id)}
                                        className="whitespace-nowrap flex items-center gap-1.5 text-[11px] font-bold text-gray-500 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 transition-colors uppercase tracking-wider"
                                    >
                                        <sub.icon size={14} className="opacity-70" />
                                        {sub.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </>
            )}

            <AdSlot />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-12">
                        {/* Hero / General Section */}
                        <div className="space-y-6">
                            {activeNews && (
                                <div className="group/slider relative block">
                                    <Link to={`/haber/${activeNews.slug}`} className="block">
                                        <article className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-gray-200 dark:border-slate-800 shadow-lg hover:shadow-2xl transition-all duration-500">
                                            <div className="relative aspect-square md:aspect-[16/9] lg:h-[550px] overflow-hidden">
                                                {carouselNews.map((news, idx) => (
                                                    <img
                                                        key={news.id}
                                                        src={news.image}
                                                        alt={decodeHTML(news.title)}
                                                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${idx === currentSlide ? 'opacity-100 scale-100 relative' : 'opacity-0 scale-105 absolute'}`}
                                                    />
                                                ))}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                                                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 lg:p-10 animate-fade-in-up" key={activeNews.id}>
                                                    <span className={`inline-block ${config.color} text-white md:text-sm text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-lg mb-4 shadow-md`}>
                                                        {isEkonomi ? 'MANŞET' : 'ÖNE ÇIKAN'}
                                                    </span>
                                                    <h2 className="w-full md:w-[90%] xl:w-[85%] text-2xl md:text-3xl lg:text-4xl font-extrabold text-white leading-[1.3] md:leading-snug mb-3 group-hover/slider:text-red-300 transition-colors drop-shadow-lg">
                                                        {decodeHTML(activeNews.title)}
                                                    </h2>
                                                    {activeNews.summary && (
                                                        <p className="text-white/90 text-sm md:text-base lg:text-lg line-clamp-2 md:line-clamp-3 mb-5 hidden sm:block max-w-3xl drop-shadow-md leading-relaxed">
                                                            {decodeHTML(activeNews.summary)}
                                                        </p>
                                                    )}
                                                    <div className="flex items-center gap-4 text-white/80 text-xs md:text-sm mt-4 font-medium">
                                                        <span className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full">
                                                            <Clock size={16} className="text-white" />
                                                            {timeSince(activeNews.publishedAt)}
                                                        </span>
                                                        <span className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full">
                                                            <User size={16} className="text-white" />
                                                            {activeNews.author || 'G24 Haber'}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </article>
                                    </Link>

                                    {/* Pagination Dots */}
                                    {carouselNews.length > 1 && (
                                        <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 flex gap-2.5 z-10">
                                            {carouselNews.map((_, idx) => (
                                                <button
                                                    key={idx}
                                                    onClick={(e) => { e.preventDefault(); setCurrentSlide(idx); }}
                                                    className={`h-2.5 rounded-full transition-all duration-300 shadow-sm ${idx === currentSlide ? 'bg-white w-8' : 'bg-white/40 hover:bg-white/80 w-2.5'} `}
                                                    aria-label={`Go to slide ${idx + 1}`}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="space-y-4">
                                {restOfGeneral.map((item) => (
                                    <NewsCard key={item.id} item={item} color={config.color} />
                                ))}
                            </div>
                        </div>

                        {isEkonomi && groupedNews && (
                            <div className="space-y-16">
                                {ekonomiConfig.filter(sc => sc.id !== 'hesaplama-araclari').map((sub) => {
                                    const items = groupedNews[sub.id];
                                    if (!items || items.length === 0) return null;

                                    return (
                                        <section key={sub.id} id={sub.id} className="space-y-6 scroll-mt-20">
                                            <div className="flex items-center justify-between border-b-2 border-slate-900 dark:border-white pb-2 relative">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-900 dark:text-white">
                                                        <sub.icon size={20} />
                                                    </div>
                                                    <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">
                                                        {sub.name}
                                                    </h2>
                                                </div>
                                                <span className="text-[10px] font-bold text-slate-400 bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                                                    {items.length} HABER
                                                </span>
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                {items.map((item) => (
                                                    <Link key={item.id} to={`/haber/${item.slug}`} className="group block h-full">
                                                        <article className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 overflow-hidden hover:shadow-lg transition-all h-full flex flex-col">
                                                            <div className="aspect-video overflow-hidden relative">
                                                                <img
                                                                    src={item.image}
                                                                    alt={item.title}
                                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                                />
                                                                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                            </div>
                                                            <div className="p-4 flex-1 flex flex-col">
                                                                <h3 className="text-sm font-bold text-gray-900 dark:text-white leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mb-2 line-clamp-2">
                                                                    {item.title}
                                                                </h3>
                                                                <div className="mt-auto pt-3 border-t border-gray-50 dark:border-slate-800/50 flex items-center justify-between text-[10px] text-gray-400 font-medium">
                                                                    <span>{item.publishedAt ? timeSince(item.publishedAt) : ''}</span>
                                                                    <div className="flex items-center gap-3">
                                                                        <span className="flex items-center gap-1"><Clock size={10} /> {timeSince(item.publishedAt)}</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </article>
                                                    </Link>
                                                ))}
                                            </div>
                                        </section>
                                    );
                                })}

                            </div>
                        )}

                        {newsItems.length === 0 && (
                            <div className="bg-white dark:bg-slate-900 rounded-2xl p-12 text-center border border-gray-200 dark:border-slate-800">
                                <p className="text-gray-400 dark:text-gray-500">Bu kategoride henüz haber bulunmamaktadır.</p>
                            </div>
                        )}
                    </div>

                    <aside className="space-y-6">
                        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-5">
                            <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
                                <TrendingUp size={16} className="text-red-500" />
                                Çok Okunanlar
                            </h3>
                            <div className="space-y-4">
                                {trending.map((item, i) => (
                                    <Link
                                        key={item.id}
                                        to={`/haber/${item.slug}`}
                                        className="flex items-start gap-3 group"
                                    >
                                        <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-gray-500 dark:text-gray-400 mt-0.5">
                                            {i + 1}
                                        </span>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors leading-snug">
                                                {item.title}
                                            </p>
                                            <span className="text-[11px] text-gray-400 mt-1 block">{item.category}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-5">
                            <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Diğer Kategoriler</h3>
                            <div className="grid grid-cols-2 gap-2">
                                {Object.entries(categoryConfig)
                                    .filter(([s]) => s !== slug)
                                    .map(([s, cfg]) => (
                                        <Link
                                            key={s}
                                            to={`/kategori/${s}`}
                                            className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                                        >
                                            <span className={`w-2 h-2 rounded-full ${cfg.color}`} />
                                            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{cfg.name}</span>
                                        </Link>
                                    ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            <AdSlot />
            <Footer />
        </div>
    );
}

function NewsCard({ item, color }: { item: NewsItem; color: string }) {
    return (
        <Link to={`/haber/${item.slug}`} className="group block">
            <article className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 overflow-hidden hover:shadow-lg transition-shadow flex flex-col sm:flex-row">
                <div className="sm:w-48 md:w-56 flex-shrink-0 aspect-video sm:aspect-auto overflow-hidden">
                    <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                </div>
                <div className="flex-1 p-4 md:p-5 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-2">
                        <span className={`${color} text-white text-[10px] font-bold px-2 py-0.5 rounded-md`}>
                            {item.category}
                        </span>
                        {item.subCategory && (
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                                {item.subCategory}
                            </span>
                        )}
                        {item.publishedAt && (
                            <span className="text-[10px] text-gray-400 flex items-center gap-1 ml-auto">
                                <Clock size={10} />
                                {timeSince(item.publishedAt)}
                            </span>
                        )}
                    </div>
                    <h3 className="text-sm md:text-base font-bold text-gray-900 dark:text-white leading-snug group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors mb-1.5">
                        {item.title}
                    </h3>
                    {item.summary && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 hidden md:block">{item.summary}</p>
                    )}
                    <span className="text-[11px] text-gray-400 mt-2">
                        {item.publishedAt ? timeSince(item.publishedAt) : ''}
                    </span>
                </div>
            </article>
        </Link>
    );
}

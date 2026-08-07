import { useState, useEffect } from 'react';
import Header from '../sections/Header';
import BreakingNews from '../sections/BreakingNews';
import Hero from '../sections/Hero';
import TrendingSidebar from '../components/TrendingSidebar';
import CategorySection from '../sections/CategorySection';
import VideoSection from '../sections/VideoSection';
import PhotoGallery from '../sections/PhotoGallery';
import Footer from '../sections/Footer';
import ScrollToTop from '../sections/ScrollToTop';
import AdSlot from '../sections/AdSlot';
import { useNews } from '../context/NewsContext';
import { timeSince } from '../utils/dateUtils';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';

function DynamicCategorySection({ id, title, categoryName }: { id: string; title: string; categoryName: string }) {
    const { getByCategory, isLoadingLive } = useNews();
    const items = getByCategory(categoryName);

    // Loading skeleton for category sections
    if (isLoadingLive && items.length === 0) {
        return (
            <section id={id} className="scroll-mt-24">
                <div className="flex items-center gap-3 mb-5">
                    <Skeleton className="h-7 w-32 rounded-lg" />
                    <Skeleton className="h-px flex-1" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-1">
                        <Skeleton className="h-64 rounded-2xl w-full" />
                    </div>
                    <div className="md:col-span-2 space-y-3">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <Skeleton key={i} className="h-16 rounded-xl w-full" />
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    if (items.length === 0) return null;

    const featured = {
        id: items[0].id,
        title: items[0].title,
        image: items[0].image,
        category: items[0].category,
        time: timeSince(items[0].publishedAt),
        excerpt: items[0].summary,
        slug: items[0].slug,
    };

    const sideItems = items.slice(1, 5).map((n) => ({
        id: n.id,
        title: n.title,
        image: n.image,
        category: n.category,
        time: timeSince(n.publishedAt),
        slug: n.slug,
    }));

    return <CategorySection id={id} title={title} featured={featured} items={sideItems} />;
}

export default function HomePage({ isDark, toggleDark }: { isDark: boolean; toggleDark: () => void }) {
    const [readingProgress, setReadingProgress] = useState(0);
    const { isLoadingLive, publishedNews, rssError } = useNews();

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (window.scrollY / totalHeight) * 100;
            setReadingProgress(progress);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // RSS haberleri yüklenirken tam sayfa yükleme ekranı göster.
    if (isLoadingLive && publishedNews.length === 0) {
        return (
            <>
                <Header isDark={isDark} toggleDark={toggleDark} />
                <div className="pt-14 lg:pt-[69px]">
                    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
                        <div className="relative w-16 h-16 mb-6">
                            <div className="absolute inset-0 rounded-full border-4 border-red-100 dark:border-slate-800" />
                            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#E31E24] animate-spin" />
                        </div>
                        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
                            RSS Haberleri Yükleniyor
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 text-center max-w-sm">
                            Haber kaynaklarından güncel içerikler çekiliyor. Lütfen bekleyin...
                        </p>
                    </div>
                </div>
            </>
        );
    }

    // RSS yüklemesi başarısız olduysa ve hiç haber yoksa hata ekranı göster.
    if (!isLoadingLive && rssError && publishedNews.length === 0) {
        return (
            <>
                <Header isDark={isDark} toggleDark={toggleDark} />
                <div className="pt-14 lg:pt-[69px]">
                    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
                        <div className="w-16 h-16 mb-6 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
                            <svg className="w-8 h-8 text-[#E31E24]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
                            Haberler Yüklenemedi
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">
                            RSS kaynaklarından haber çekilemedi. Lütfen sayfayı yenileyin veya daha sonra tekrar deneyin.
                        </p>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            {/* Reading Progress Bar */}
            <div
                className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-red-600 to-rose-500 z-[100] transition-all duration-150 rounded-r-full shadow-lg shadow-red-500/30"
                style={{ width: `${readingProgress}%` }}
            />

            {/* Header */}
            <Header isDark={isDark} toggleDark={toggleDark} />

            {/* Top bar (9px) + navbar (60px) = 69px */}
            <div className="pt-14 lg:pt-[69px]">

            {/* Breaking News Ticker */}
            <BreakingNews />

            {/* Hero (Sürmanşet) */}
            <Hero />

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
                {/* Top Ad Slot */}
                <div className="mt-6 lg:mt-8">
                    <AdSlot />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mt-8">
                    {/* Left Column - Content */}
                    <div className="lg:col-span-8 flex flex-col gap-8 lg:gap-10">
                        <DynamicCategorySection id="gundem" title="Gündem" categoryName="Gündem" />

                        <Separator className="bg-slate-200/60 dark:bg-slate-800/60" />

                        <DynamicCategorySection id="ekonomi" title="Ekonomi" categoryName="Ekonomi" />

                        {/* Mid-content Ad */}
                        <AdSlot />

                        <Separator className="bg-slate-200/60 dark:bg-slate-800/60" />

                        <DynamicCategorySection id="dunya" title="Dünya" categoryName="Dünya" />

                        <Separator className="bg-slate-200/60 dark:bg-slate-800/60" />

                        <DynamicCategorySection id="spor" title="Spor" categoryName="Spor" />
                    </div>

                    {/* Right Column - Sidebar */}
                    <aside className="lg:col-span-4 flex flex-col gap-6 lg:gap-8">
                        <TrendingSidebar />
                        <AdSlot />
                    </aside>
                </div>
            </main>

            {/* Media Band */}
            <div className="bg-slate-900 border-t border-slate-800 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="dark">
                        <VideoSection />
                        <div className="h-16" />
                        <PhotoGallery />
                    </div>
                </div>
            </div>

            <Footer />
            <ScrollToTop />
            </div>
        </>
    );
}

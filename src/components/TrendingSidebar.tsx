import { Link } from 'react-router-dom';
import { useNews } from '@/context/NewsContext';
import { decodeHTML } from '@/utils/textUtils';
import { timeSince } from '@/utils/dateUtils';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { TrendingUp, Flame, Clock } from 'lucide-react';

export default function TrendingSidebar() {
    const { trendingNews, isLoadingLive } = useNews();

    // Loading skeleton
    if (isLoadingLive && trendingNews.length === 0) {
        return (
            <Card className="border border-slate-200/80 bg-white/80 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70 shadow-sm rounded-3xl p-0 gap-0">
                <div className="flex items-center gap-3 px-6 pt-6 pb-3">
                    <Skeleton className="h-9 w-9 rounded-xl" />
                    <Skeleton className="h-6 w-40" />
                </div>
                <Separator className="mx-6" />
                <CardContent className="p-5 space-y-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <Skeleton className="h-8 w-8 rounded-lg flex-shrink-0" />
                            <div className="flex-1 space-y-1.5">
                                <Skeleton className="h-3 w-16" />
                                <Skeleton className="h-4 w-full" />
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        );
    }

    if (trendingNews.length === 0) return null;

    return (
        <Card className="border border-slate-200/80 bg-white/80 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-3xl p-0 gap-0">
            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-6 pb-3">
                <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-rose-700 shadow-lg shadow-red-900/20">
                        <Flame className="text-white" size={18} />
                    </div>
                    <div>
                        <h2 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">Çok Okunanlar</h2>
                        <p className="text-[10px] text-muted-foreground">Bugün en çok tıklanan</p>
                    </div>
                </div>
                <TrendingUp size={16} className="text-red-600 animate-pulse" />
            </div>

            <Separator className="mx-6" />

            {/* List */}
            <CardContent className="p-4 lg:p-5">
                <div className="flex flex-col gap-2">
                    {trendingNews.map((news, index) => (
                        <Card
                            key={news.id}
                            className="group/card flex items-center gap-3 overflow-hidden border border-slate-200/80 hover:border-red-200 dark:border-slate-800 dark:hover:border-red-900/50 transition-all duration-300 hover:-translate-x-0.5 hover:shadow-md rounded-2xl bg-slate-50/70 dark:bg-slate-950/60 p-3"
                            style={{ opacity: 0, animation: `fadeInUp 0.4s ease-out ${index * 0.08}s forwards` }}
                        >
                            {/* Rank Number */}
                            <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black italic transition-colors ${
                                index === 0
                                    ? 'bg-red-600 text-white shadow-md shadow-red-900/20'
                                    : index === 1
                                        ? 'bg-red-500/80 text-white'
                                        : index === 2
                                            ? 'bg-red-400/60 text-white'
                                            : 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-500 group-hover/card:bg-red-100 group-hover/card:text-red-600 dark:group-hover/card:bg-red-950/50 dark:group-hover/card:text-red-400'
                            }`}>
                                {index + 1}
                            </div>

                            <Link to={`/haber/${news.slug}`} className="min-w-0 flex-1">
                                <Badge variant="outline" className="mb-1 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0 border-red-200 text-red-600 dark:border-red-800 dark:text-red-400">
                                    {news.category}
                                </Badge>
                                <h3 className="text-sm font-semibold leading-snug text-slate-900 dark:text-white line-clamp-2 transition-colors group-hover/card:text-red-600">
                                    {decodeHTML(news.title)}
                                </h3>
                                <span className="flex items-center gap-1 mt-1.5 text-[10px] text-muted-foreground">
                                    <Clock size={10} />
                                    {timeSince(news.publishedAt)}
                                </span>
                            </Link>
                        </Card>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

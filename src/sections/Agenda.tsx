import { Calendar, Clock, ArrowRight, Eye, MessageCircle, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNews } from '@/context/NewsContext';
import { timeSince } from '@/utils/dateUtils';
import { decodeHTML } from '@/utils/textUtils';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';

export default function Agenda() {
  const { getByCategory, isLoadingLive } = useNews();
  const agendaItems = getByCategory('Gündem');

  if (isLoadingLive && agendaItems.length === 0) {
    return (
      <section id="gundem" className="py-6 lg:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <Skeleton className="h-8 w-8 rounded-lg" />
            <Skeleton className="h-7 w-28" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Card key={i} className={`overflow-hidden ${i === 0 ? 'md:col-span-2 lg:col-span-2 lg:row-span-2' : ''}`}>
                <Skeleton className={`${i === 0 ? 'aspect-[16/9]' : 'aspect-video'} w-full`} />
                <CardContent className="p-4 space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className={`${i === 0 ? 'h-7' : 'h-5'} w-full`} />
                  <Skeleton className="h-4 w-3/4" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (agendaItems.length === 0) return null;

  const leadStory = agendaItems[0];
  const subStories = agendaItems.slice(1, 5);
  const sideStories = agendaItems.slice(5, 9);

  return (
    <section id="gundem" className="py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-red-600/10 dark:bg-red-600/20">
              <Calendar className="text-red-600" size={20} />
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Gündem</h2>
              <p className="text-xs text-muted-foreground">Türkiye'nin en sıcak başlıkları</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" asChild className="group text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30">
            <Link to="/kategori/gundem">
              Tüm Gündem
              <ArrowRight size={14} className="ml-1 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </div>

        <Separator className="mb-6" />

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Lead Story - spans 2 cols + 2 rows */}
          <Card className="group/card md:col-span-2 lg:col-span-2 lg:row-span-2 overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-500 rounded-3xl bg-slate-50 dark:bg-slate-900/60 p-0 gap-0">
            <Link to={`/haber/${leadStory.slug}`} className="block h-full">
              <div className="relative aspect-[16/9] lg:aspect-[16/10] overflow-hidden">
                <img
                  src={leadStory.image}
                  alt={decodeHTML(leadStory.title)}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 text-xs font-bold rounded-lg shadow-lg shadow-red-900/30 border-0">
                    {leadStory.category}
                  </Badge>
                  {leadStory.subCategory && (
                    <Badge variant="secondary" className="bg-white/20 backdrop-blur-sm text-white border-0 text-xs">
                      {leadStory.subCategory}
                    </Badge>
                  )}
                </div>
                <div className="absolute bottom-0 inset-x-0 p-5 lg:p-7">
                  <h3 className="text-xl lg:text-2xl xl:text-3xl font-black text-white leading-tight mb-2 group-hover/card:text-red-200 transition-colors line-clamp-3">
                    {decodeHTML(leadStory.title)}
                  </h3>
                  {leadStory.summary && (
                    <p className="text-white/70 text-sm leading-relaxed line-clamp-2 mb-3 max-w-2xl">
                      {decodeHTML(leadStory.summary)}
                    </p>
                  )}
                  <div className="flex items-center gap-4 text-xs text-white/60">
                    <span className="flex items-center gap-1.5">
                      <Clock size={13} />
                      {timeSince(leadStory.publishedAt)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Eye size={13} />
                      {leadStory.readTime || '3 dk'}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </Card>

          {/* Sub Stories Column */}
          {subStories.map((news, index) => (
            <Card
              key={news.id}
              className="group/card overflow-hidden border border-slate-200/80 hover:border-red-200 dark:border-slate-800 dark:hover:border-red-900/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg rounded-2xl bg-white dark:bg-slate-900/70 p-0 gap-0"
              style={{ opacity: 0, animation: `fadeInUp 0.5s ease-out ${index * 0.1}s forwards` }}
            >
              <Link to={`/haber/${news.slug}`} className="block">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={news.image}
                    alt={decodeHTML(news.title)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-red-600 hover:bg-red-700 text-white px-2.5 py-0.5 text-[10px] font-bold rounded-md shadow-md shadow-red-900/20 border-0">
                      {news.category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="text-sm lg:text-base font-bold text-slate-900 dark:text-white leading-snug line-clamp-2 group-hover/card:text-red-600 transition-colors mb-2">
                    {decodeHTML(news.title)}
                  </h3>
                  <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {timeSince(news.publishedAt)}
                    </span>
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}

          {/* Side Stories (3rd column, rows 1-2) */}
          {sideStories.length > 0 && (
            <div className="flex flex-col gap-3 lg:col-start-3 lg:row-start-1 lg:row-span-2">
              {sideStories.map((news, index) => (
                <Card
                  key={news.id}
                  className="group/card flex items-center gap-3 overflow-hidden border border-slate-200/80 hover:border-red-200 dark:border-slate-800 dark:hover:border-red-900/50 transition-all duration-300 hover:-translate-x-0.5 hover:shadow-md rounded-2xl bg-white dark:bg-slate-900/70 p-3 gap-0"
                  style={{ opacity: 0, animation: `fadeInUp 0.4s ease-out ${(index + 4) * 0.08}s forwards` }}
                >
                  <Link to={`/haber/${news.slug}`} className="flex items-center gap-3 w-full">
                    <div className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden">
                      <img
                        src={news.image}
                        alt={decodeHTML(news.title)}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-110"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <Badge variant="outline" className="mb-1 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0 border-red-200 text-red-600 dark:border-red-800 dark:text-red-400">
                        {news.category}
                      </Badge>
                      <h4 className="text-xs font-semibold text-slate-900 dark:text-white leading-snug line-clamp-2 group-hover/card:text-red-600 transition-colors">
                        {decodeHTML(news.title)}
                      </h4>
                      <span className="flex items-center gap-1 mt-1 text-[10px] text-muted-foreground">
                        <Clock size={10} />
                        {timeSince(news.publishedAt)}
                      </span>
                    </div>
                  </Link>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

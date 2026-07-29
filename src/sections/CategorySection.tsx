import { ArrowRight, Clock, Eye, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface NewsItem {
  id: string;
  title: string;
  image: string;
  category: string;
  time: string;
  excerpt?: string;
  slug?: string;
}

interface CategorySectionProps {
  id?: string;
  title: string;
  featured: NewsItem;
  items: NewsItem[];
}

export default function CategorySection({ id, title, featured, items }: CategorySectionProps) {
  return (
    <section id={id}>
      <Card className="overflow-hidden border border-slate-200/80 bg-white/80 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-3xl p-0 gap-0">
        {/* Header */}
        <div className="flex items-center justify-between px-5 lg:px-6 pt-5 lg:pt-6 pb-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-red-600/10 dark:bg-red-600/20">
              <TrendingUp className="text-red-600" size={18} />
            </div>
            <div>
              <h2 className="text-lg lg:text-xl font-black tracking-tight text-slate-900 dark:text-white">{title}</h2>
              <p className="text-[10px] text-muted-foreground">Son gelişmeler</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="group text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30 text-xs font-semibold"
          >
            <Link to={`/kategori/${id || 'gundem'}`}>
              Tümünü Gör
              <ArrowRight size={13} className="ml-1 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </div>

        <Separator className="mx-6" />

        {/* Content Grid */}
        <CardContent className="p-5 lg:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {/* Featured (Left) */}
            <Card className="group/card overflow-hidden border border-slate-200/80 hover:border-red-200 dark:border-slate-800 dark:hover:border-red-900/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg rounded-2xl bg-slate-50 dark:bg-slate-950/60 p-0 gap-0">
              <Link to={`/haber/${featured.slug || featured.id}`} className="block">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-red-600 hover:bg-red-700 text-white px-2.5 py-0.5 text-[10px] font-bold rounded-md shadow-md shadow-red-900/20 border-0">
                      {featured.category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4 lg:p-5">
                  <h3 className="text-base lg:text-lg font-bold leading-snug text-slate-900 dark:text-white transition-colors group-hover/card:text-red-600 mb-2 line-clamp-2">
                    {featured.title}
                  </h3>
                  {featured.excerpt && (
                    <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2 mb-3">
                      {featured.excerpt}
                    </p>
                  )}
                  <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Clock size={12} />
                      {featured.time}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Eye size={12} />
                      3 dk okuma
                    </span>
                  </div>
                </CardContent>
              </Link>
            </Card>

            {/* Side Items (Right) */}
            <div className="flex flex-col gap-3">
              {items.map((item, index) => (
                <Card
                  key={item.id}
                  className="group/card flex items-center overflow-hidden border border-slate-200/80 hover:border-red-200 dark:border-slate-800 dark:hover:border-red-900/50 transition-all duration-300 hover:-translate-x-0.5 hover:shadow-md rounded-2xl bg-white dark:bg-slate-900/70 p-2 gap-0"
                  style={{ opacity: 0, animation: `fadeInUp 0.4s ease-out ${index * 0.1}s forwards` }}
                >
                  <Link to={`/haber/${item.slug || item.id}`} className="flex items-center gap-3 w-full p-1">
                    <div className="flex-shrink-0 w-[88px] h-[72px] rounded-xl overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-110"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <Badge variant="outline" className="mb-1 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0 border-red-200 text-red-600 dark:border-red-800 dark:text-red-400">
                        {item.category}
                      </Badge>
                      <h4 className="text-sm font-semibold leading-snug text-slate-900 dark:text-white line-clamp-2 transition-colors group-hover/card:text-red-600">
                        {item.title}
                      </h4>
                      <span className="flex items-center gap-1 mt-1.5 text-[10px] text-muted-foreground">
                        <Clock size={10} />
                        {item.time}
                      </span>
                    </div>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

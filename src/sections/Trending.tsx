import { TrendingUp, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNews } from '@/context/NewsContext';
import { timeSince } from '@/utils/dateUtils';

export default function Trending() {
  const { trendingNews } = useNews();

  if (trendingNews.length === 0) return null;

  return (
    <section className="py-8 lg:py-12 bg-gray-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="text-red-600" size={24} />
          <h2 className="section-title">Çok Okunanlar</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {trendingNews.map((news, index) => (
            <article
              key={news.id}
              className="group"
              style={{ opacity: 0, animation: `fadeInUp 0.5s ease-out ${index * 0.1}s forwards` }}
            >
              <Link to={`/haber/${news.slug}`} className="block">
                <div className="aspect-square rounded-xl overflow-hidden mb-3">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <span className="text-xs font-semibold text-red-600 mb-1 block">{news.category}</span>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-2 group-hover:text-red-600 transition-colors">
                  {news.title}
                </h3>
                <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mt-2">
                  <Clock size={12} />
                  {timeSince(news.publishedAt)}
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

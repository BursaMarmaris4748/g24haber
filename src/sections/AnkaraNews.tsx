import { MapPin } from 'lucide-react';
import { ankaraNews } from '@/data/newsData';

export default function AnkaraNews() {
  return (
    <section className="py-6 lg:py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <MapPin className="text-[#E31E24]" size={24} />
          <h2 className="section-title mb-0">Ankara Haberleri</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ankaraNews.map((news, index) => (
            <article 
              key={news.id}
              className="news-card group"
              style={{ 
                opacity: 0, 
                animation: `slideInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s forwards` 
              }}
            >
              <a href={`#${news.slug}`} className="block">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="news-image w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 category-badge">
                    {news.category}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="news-title font-bold text-gray-900 text-sm line-clamp-2">
                    {news.title}
                  </h3>
                  <span className="text-xs text-gray-500 mt-2 block">
                    {new Date(news.publishedAt).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

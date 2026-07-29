import { TrendingUp } from 'lucide-react';
import { mostReadNews } from '@/data/newsData';

export default function MostRead() {
  return (
    <section className="py-6 lg:py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Most Read List */}
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="text-[#E31E24]" size={24} />
              <h2 className="section-title mb-0">Çok Okunanlar</h2>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              {mostReadNews.map((news, index) => (
                <a
                  key={news.id}
                  href={`#${news.slug}`}
                  className="numbered-item group"
                >
                  <span className={`number ${index === 0 ? 'text-[#E31E24]' : ''}`}>
                    {index + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-semibold text-[#E31E24] mb-1 block">
                      {news.category}
                    </span>
                    <h3 className="text-base font-bold text-gray-900 group-hover:text-[#E31E24] transition-colors line-clamp-2">
                      {news.title}
                    </h3>
                  </div>
                  <div className="flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden hidden sm:block">
                    <img
                      src={news.image}
                      alt={news.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Featured Small Cards */}
          <div className="lg:col-span-4">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Öne Çıkanlar</h3>
            <div className="space-y-4">
              {mostReadNews.slice(0, 3).map((news) => (
                <article 
                  key={`featured-${news.id}`}
                  className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group"
                >
                  <a href={`#${news.slug}`} className="block">
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3">
                      <span className="text-xs font-semibold text-[#E31E24]">
                        {news.category}
                      </span>
                      <h4 className="text-sm font-bold text-gray-900 mt-1 group-hover:text-[#E31E24] transition-colors line-clamp-2">
                        {news.title}
                      </h4>
                    </div>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

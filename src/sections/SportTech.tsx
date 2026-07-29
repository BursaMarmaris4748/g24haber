import { Trophy, Cpu, Zap } from 'lucide-react';
import { sportNews, techNews } from '@/data/newsData';

export default function SportTech() {
  return (
    <section className="py-6 lg:py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Sports */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Trophy className="text-[#E31E24]" size={24} />
              <h2 className="section-title mb-0">Spor</h2>
            </div>
            
            <div className="space-y-4">
              {sportNews.map((news, index) => (
                <article 
                  key={news.id}
                  className="group flex gap-4 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
                  style={{ 
                    opacity: 0, 
                    animation: `slideInLeft 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s forwards` 
                  }}
                >
                  <a href={`#${news.slug}`} className="flex gap-4 w-full">
                    <div className="flex-shrink-0 w-24 h-20 rounded-lg overflow-hidden">
                      <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-semibold text-[#E31E24]">
                        {news.category}
                      </span>
                      <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#E31E24] transition-colors line-clamp-2">
                        {news.title}
                      </h3>
                      <span className="text-xs text-gray-500 mt-1 block">
                        {new Date(news.publishedAt).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </a>
                </article>
              ))}
            </div>
          </div>

          {/* Technology */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Cpu className="text-[#E31E24]" size={24} />
              <h2 className="section-title mb-0">Bilim ve Teknoloji</h2>
            </div>
            
            <div className="space-y-4">
              {techNews.map((news, index) => (
                <article 
                  key={news.id}
                  className="group flex gap-4 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
                  style={{ 
                    opacity: 0, 
                    animation: `slideInRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s forwards` 
                  }}
                >
                  <a href={`#${news.slug}`} className="flex gap-4 w-full">
                    <div className="flex-shrink-0 w-24 h-20 rounded-lg overflow-hidden">
                      <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-semibold text-[#E31E24]">
                        {news.category}
                      </span>
                      <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#E31E24] transition-colors line-clamp-2">
                        {news.title}
                      </h3>
                      <span className="text-xs text-gray-500 mt-1 block">
                        {new Date(news.publishedAt).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Section */}
        <div className="mt-8">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="text-[#E31E24]" size={24} />
            <h2 className="section-title mb-0">İnteraktif</h2>
          </div>
          
          <div className="bg-gradient-to-r from-[#E31E24] to-[#B91C1C] rounded-xl p-6 lg:p-8 text-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-black mb-2">2025</div>
                <p className="text-white/80">Yılının En İyi Haberleri</p>
                <button className="mt-4 bg-white text-[#E31E24] px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                  Oyla
                </button>
              </div>
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-black mb-2">24/7</div>
                <p className="text-white/80">Canlı Haber Takibi</p>
                <button className="mt-4 bg-white text-[#E31E24] px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                  İzle
                </button>
              </div>
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-black mb-2">G24</div>
                <p className="text-white/80">Mobil Uygulama</p>
                <button className="mt-4 bg-white text-[#E31E24] px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                  İndir
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { BarChart3 } from 'lucide-react';
import { infographics } from '@/data/newsData';

export default function Infographic() {
  return (
    <section className="py-6 lg:py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <BarChart3 className="text-[#E31E24]" size={24} />
          <h2 className="section-title mb-0">İnfografik</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {infographics.map((item, index) => (
            <article 
              key={item.id}
              className="infographic-card group"
              style={{ 
                opacity: 0, 
                animation: `slideInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s forwards` 
              }}
            >
              <a href={`#${item.slug}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 bg-white">
                  <h3 className="font-bold text-gray-900 group-hover:text-[#E31E24] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                      {item.description}
                    </p>
                  )}
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

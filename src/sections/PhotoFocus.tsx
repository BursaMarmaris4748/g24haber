import { Camera } from 'lucide-react';
import { photos } from '@/data/newsData';

export default function PhotoFocus() {
  return (
    <section className="py-6 lg:py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <Camera className="text-[#E31E24]" size={24} />
          <h2 className="section-title mb-0">Foto Fokus</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {photos.map((photo, index) => (
            <article 
              key={photo.id}
              className="photo-card group"
              style={{ 
                opacity: 0, 
                animation: `slideInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s forwards` 
              }}
            >
              <a href={`#${photo.slug}`} className="block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6">
                    <h3 className="text-white font-bold text-lg lg:text-xl group-hover:text-[#E31E24] transition-colors line-clamp-2">
                      {photo.title}
                    </h3>
                    {photo.photographer && (
                      <p className="text-gray-300 text-sm mt-2">
                        Fotoğraf: {photo.photographer}
                      </p>
                    )}
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Camera, ChevronRight } from 'lucide-react';

const photos = [
  {
    id: '1',
    title: 'Bosna Savaşı\'nda hayatları kurtaran geçit: Umut Tüneli',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop',
    photographer: 'G24 Fotoğraf',
  },
  {
    id: '2',
    title: 'Erzurum\'da Kutsal Emanetler ve Vakıf Eserleri Sergisi açıldı',
    image: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=600&h=400&fit=crop',
    photographer: 'G24 Fotoğraf',
  },
  {
    id: '3',
    title: 'İstanbul\'da kar yağışı etkili oldu',
    image: 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=600&h=400&fit=crop',
    photographer: 'G24 Fotoğraf',
  },
  {
    id: '4',
    title: 'Ramazan ayının ilk iftarı',
    image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=600&h=400&fit=crop',
    photographer: 'G24 Fotoğraf',
  },
];

export default function PhotoGallery() {
  return (
    <section className="py-8 lg:py-12 bg-gray-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Camera className="text-red-600" size={24} />
            <h2 className="section-title">Foto Galeri</h2>
          </div>
          <a 
            href="#" 
            className="flex items-center gap-1 text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
          >
            Tümünü Gör
            <ChevronRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {photos.map((photo, index) => (
            <article 
              key={photo.id}
              className="group relative rounded-xl overflow-hidden aspect-[4/3]"
              style={{ opacity: 0, animation: `fadeInUp 0.5s ease-out ${index * 0.1}s forwards` }}
            >
              <a href="#" className="block w-full h-full">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-sm font-bold text-white line-clamp-2">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">{photo.photographer}</p>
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

import { Play, Film, Eye } from 'lucide-react';

const videos = [
  {
    id: '1',
    title: 'Cumhurbaşkanı Erdoğan İstanbul\'da bir ailenin iftar sofrasına konuk oldu',
    thumbnail: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&h=450&fit=crop',
    duration: '2:45',
    views: '125K',
  },
  {
    id: '2',
    title: 'KIZILELMA testleri başarıyla geçiyor',
    thumbnail: 'https://images.unsplash.com/photo-1506947411487-a56738267384?w=400&h=225&fit=crop',
    duration: '3:20',
    views: '89K',
  },
  {
    id: '3',
    title: 'Fırtına sahil yolunu bastı: Dev dalgalar oluştu',
    thumbnail: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=225&fit=crop',
    duration: '1:30',
    views: '234K',
  },
  {
    id: '4',
    title: 'Sahura mehter marşıyla uyandılar',
    thumbnail: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=225&fit=crop',
    duration: '4:15',
    views: '67K',
  },
];

export default function VideoSection() {
  const mainVideo = videos[0];
  const sideVideos = videos.slice(1);

  return (
    <section className="py-8 lg:py-12 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <Film className="text-red-500" size={24} />
          <h2 className="text-xl font-bold text-white relative inline-flex items-center gap-3">
            Videolar
            <span className="w-12 h-0.5 bg-red-500"></span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Video */}
          <div className="lg:col-span-2">
            <article className="group relative rounded-xl overflow-hidden">
              <div className="aspect-video">
                <img
                  src={mainVideo.thumbnail}
                  alt={mainVideo.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="play-button rounded-xl">
                <Play size={48} fill="white" />
              </div>
              <div className="absolute bottom-4 right-4 bg-black/80 text-white text-sm font-medium px-3 py-1 rounded-lg">
                {mainVideo.duration}
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6 bg-gradient-to-t from-black/90 to-transparent">
                <h3 className="text-lg lg:text-xl font-bold text-white group-hover:text-red-400 transition-colors">
                  {mainVideo.title}
                </h3>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                  <span className="flex items-center gap-1">
                    <Eye size={14} />
                    {mainVideo.views} görüntülenme
                  </span>
                </div>
              </div>
            </article>
          </div>

          {/* Playlist */}
          <div className="flex flex-col gap-4">
            {sideVideos.map((video, index) => (
              <article 
                key={video.id}
                className="group relative flex gap-3 p-2 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                style={{ opacity: 0, animation: `fadeInUp 0.4s ease-out ${index * 0.1}s forwards` }}
              >
                <a href="#" className="flex gap-3 w-full">
                  <div className="flex-shrink-0 w-28 h-16 rounded-lg overflow-hidden relative">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play size={20} fill="white" className="text-white" />
                    </div>
                    <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
                      {video.duration}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-white line-clamp-2 group-hover:text-red-400 transition-colors">
                      {video.title}
                    </h4>
                    <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                      <Eye size={12} />
                      {video.views}
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

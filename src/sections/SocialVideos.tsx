import { Play, Video, Eye } from 'lucide-react';
import { videos } from '@/data/newsData';

export default function SocialVideos() {
  return (
    <section className="py-6 lg:py-8 bg-[#1A1A1A]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Video className="text-[#E31E24]" size={24} />
            <h2 className="text-xl font-bold text-white relative pb-2">
              Sosyal Videolar
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-[#E31E24]"></span>
            </h2>
          </div>
          <a href="#" className="text-sm text-gray-400 hover:text-[#E31E24] transition-colors">
            Tümünü Gör →
          </a>
        </div>

        <div className="horizontal-scroll">
          {videos.map((video, index) => (
            <article 
              key={video.id}
              className="w-80 lg:w-96 flex-shrink-0 group"
              style={{ 
                opacity: 0, 
                animation: `slideInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s forwards` 
              }}
            >
              <a href={`#${video.slug}`} className="block">
                {/* Thumbnail */}
                <div className="relative aspect-video rounded-xl overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors" />
                  
                  {/* Play Button */}
                  <div className="play-button">
                    <Play size={28} className="text-white ml-1" fill="white" />
                  </div>
                  
                  {/* Duration */}
                  <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs font-semibold px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                
                {/* Content */}
                <div className="mt-3">
                  <h3 className="text-white font-bold text-sm group-hover:text-[#E31E24] transition-colors line-clamp-2">
                    {video.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Eye size={14} />
                      {video.views}
                    </span>
                    <span>{video.publishedAt}</span>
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

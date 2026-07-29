import { useState } from 'react';
import { X, Volume2, VolumeX, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNews } from '@/context/NewsContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

export default function BreakingNews() {
  const [isVisible, setIsVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const { publishedNews, isLoadingLive } = useNews();

  if (!isVisible) return null;

  const breakingNewsItems = publishedNews.slice(0, 10);

  // Loading state
  if (isLoadingLive && breakingNewsItems.length === 0) {
    return (
      <div className="bg-gradient-to-r from-red-700 via-red-600 to-red-800 text-white relative border-b border-red-900/50 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center h-[44px]">
          <div className="flex-shrink-0 bg-red-900/80 px-4 py-2.5 flex items-center gap-2 border-r border-red-500/30 shadow-lg z-10">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse-dot shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
            <span className="text-xs font-black tracking-widest text-white drop-shadow-md hidden sm:inline-block">SON DAKİKA</span>
            <span className="text-xs font-black tracking-widest text-white drop-shadow-md sm:hidden">SON DK</span>
          </div>
          <div className="flex-1 px-4 flex items-center gap-3">
            <Skeleton className="h-3 w-3/4 bg-white/20" />
            <Skeleton className="h-3 w-1/2 bg-white/10" />
          </div>
        </div>
      </div>
    );
  }

  if (breakingNewsItems.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-red-700 via-red-600 to-red-800 text-white relative border-b border-red-900/50 shadow-md overflow-hidden group">
      <div className="max-w-7xl mx-auto flex items-center h-[44px]">

        {/* Label */}
        <div className="flex-shrink-0 bg-red-900/80 backdrop-blur-sm px-4 md:px-6 h-full flex items-center gap-2 border-r border-red-500/30 shadow-[4px_0_12px_rgba(0,0,0,0.2)] z-10 relative">
          <span className="w-2.5 h-2.5 bg-white rounded-full animate-[pulse_1.5s_cubic-bezier(0.4,0,0.6,1)_infinite] shadow-[0_0_10px_rgba(255,255,255,0.9)]" />
          <Badge variant="outline" className="bg-transparent border-white/30 text-white text-xs font-black tracking-widest px-0 border-0 hidden sm:inline-flex">
            SON DAKİKA
          </Badge>
          <span className="text-xs font-black tracking-widest text-white drop-shadow-md sm:hidden">SON DK</span>
          <div className="absolute top-0 right-[-20px] bottom-0 w-[20px] bg-gradient-to-r from-red-900/80 to-transparent pointer-events-none" />
        </div>

        {/* Ticker */}
        <div className="flex-1 overflow-hidden h-full flex items-center relative">
          <div className="absolute top-0 left-0 bottom-0 w-8 bg-gradient-to-r from-red-700 to-transparent z-10 pointer-events-none hidden md:block" />

          <div
            className="flex whitespace-nowrap items-center hover:[animation-play-state:paused] transition-all duration-300"
            style={{ animation: isPaused ? 'none' : 'ticker 45s linear infinite' }}
          >
            {[...breakingNewsItems, ...breakingNewsItems].map((item, index) => (
              <div key={`${item.id}-${index}`} className="flex items-center min-w-max">
                <Link
                  to={`/haber/${item.slug}`}
                  className="text-sm font-medium hover:text-red-100 hover:underline decoration-red-300/50 underline-offset-4 transition-colors px-2 py-2"
                  title={item.title}
                >
                  {item.title}
                </Link>
                <Zap size={14} className="mx-4 md:mx-6 text-red-300/60 shrink-0" />
              </div>
            ))}
          </div>

          <div className="absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-l from-red-800 to-transparent z-10 pointer-events-none hidden md:block" />
        </div>

        {/* Controls */}
        <div className="flex-shrink-0 h-full bg-red-800/80 backdrop-blur-sm flex items-center gap-1 px-3 border-l border-red-500/20 shadow-[-4px_0_12px_rgba(0,0,0,0.1)] z-10 relative">
          <div className="absolute top-0 left-[-20px] bottom-0 w-[20px] bg-gradient-to-l from-red-800/80 to-transparent pointer-events-none" />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsPaused(!isPaused)}
            className="text-white/80 hover:text-white hover:bg-white/20 h-8 w-8"
            title={isPaused ? 'Oynat' : 'Durdur'}
          >
            {isPaused ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsVisible(false)}
            className="text-white/80 hover:text-white hover:bg-white/20 h-8 w-8"
            title="Kapat"
          >
            <X size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}

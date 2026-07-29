import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Euro, Coins } from 'lucide-react';

interface Rate {
  name: string;
  symbol: string;
  value: number;
  change: number;
  icon: React.ReactNode;
}

export default function ExchangeRates() {
  const [isVisible, setIsVisible] = useState(true);
  
  const rates: Rate[] = [
    { name: 'USD', symbol: '$', value: 34.85, change: 0.45, icon: <DollarSign size={14} /> },
    { name: 'EUR', symbol: '€', value: 37.92, change: -0.23, icon: <Euro size={14} /> },
    { name: 'GBP', symbol: '£', value: 44.15, change: 0.12, icon: <Coins size={14} /> },
    { name: 'ALTIN', symbol: 'gr', value: 2.145, change: 1.25, icon: <Coins size={14} /> },
    { name: 'BIST 100', symbol: 'pts', value: 9.847, change: -0.85, icon: <TrendingUp size={14} /> },
    { name: 'BTC', symbol: '$', value: 67.432, change: 2.15, icon: <Coins size={14} /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="bg-[#1A1A1A] text-white py-2 border-b border-gray-800 animate-slide-down">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-6 overflow-x-auto scrollbar-hide">
          <span className="text-xs font-bold text-gray-400 flex-shrink-0">PIYASA</span>
          {rates.map((rate) => (
            <div key={rate.name} className="flex items-center gap-2 flex-shrink-0">
              <span className="text-gray-500">{rate.icon}</span>
              <span className="text-xs font-semibold">{rate.name}</span>
              <span className="text-xs">{rate.value.toLocaleString('tr-TR')}</span>
              <span className={`text-xs flex items-center gap-0.5 ${rate.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {rate.change >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                {Math.abs(rate.change)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

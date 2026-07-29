import { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer, RefreshCw, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface WeatherData {
  city: string;
  temp: number;
  condition: string;
  humidity: number;
  wind: number;
  feelsLike: number;
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetching from wttr.in (format=j1 returns JSON)
      const res = await fetch('https://wttr.in/Istanbul?format=j1');
      if (!res.ok) throw new Error('Hava durumu verisi alınamadı');

      const data = await res.json();
      const current = data.current_condition[0];

      setWeather({
        city: 'İstanbul',
        temp: parseInt(current.temp_C),
        condition: current.lang_tr?.[0]?.value || current.weatherDesc[0].value,
        humidity: parseInt(current.humidity),
        wind: parseInt(current.windspeedKmph),
        feelsLike: parseInt(current.FeelsLikeC),
      });
    } catch (err) {
      setError('Bağlantı hatası');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const getWeatherIcon = (cond: string) => {
    const lowCond = cond.toLowerCase();
    if (lowCond.includes('yağmur') || lowCond.includes('rain')) return <CloudRain size={24} className="text-blue-500" />;
    if (lowCond.includes('bulut') || lowCond.includes('cloud')) return <Cloud size={24} className="text-gray-400" />;
    return <Sun size={24} className="text-yellow-500" />;
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-gray-100 dark:border-slate-700 shadow-sm animate-pulse flex items-center justify-center min-h-[100px]">
        <RefreshCw size={20} className="text-gray-300 animate-spin" />
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-gray-100 dark:border-slate-700 shadow-sm flex items-center gap-3 text-gray-400">
        <AlertCircle size={20} />
        <span className="text-xs">{error || 'Hata oluştu'}</span>
        <button onClick={fetchWeather} className="ml-auto text-red-500 hover:rotate-180 transition-transform duration-500">
          <RefreshCw size={14} />
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-50 dark:bg-slate-700 rounded-xl group-hover:scale-110 transition-transform">
              {getWeatherIcon(weather.condition)}
            </div>
            <div>
              <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest leading-none block mb-1">Hava Durumu</span>
              <span className="text-sm font-black text-gray-900 dark:text-white leading-none capitalize">{weather.city}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-gray-900 dark:text-white leading-none mb-1">{weather.temp}°</div>
            <div className="text-[10px] font-bold text-emerald-500 dark:text-emerald-400 leading-none">CANLI</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
              <Thermometer size={14} className="text-red-500" />
            </div>
            <div>
              <span className="text-[10px] text-gray-400 dark:text-gray-500 block">Hissedilen</span>
              <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{weather.feelsLike}°C</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
              <Droplets size={14} className="text-blue-500" />
            </div>
            <div>
              <span className="text-[10px] text-gray-400 dark:text-gray-500 block">Nem Oranı</span>
              <span className="text-xs font-bold text-gray-700 dark:text-gray-300">%{weather.humidity}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-2 bg-gray-50 dark:bg-slate-700/50 flex items-center justify-between border-t border-gray-100 dark:border-slate-700">
        <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase">{weather.condition}</span>
        <div className="flex items-center gap-1.5 text-gray-400">
          <Wind size={10} />
          <span className="text-[10px] font-bold">{weather.wind} km/s</span>
        </div>
      </div>
      <Link
        to="/hava-durumu"
        className="block px-4 py-2.5 bg-blue-50 dark:bg-blue-900/20 text-center text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors border-t border-blue-100 dark:border-blue-900/30"
      >
        Tüm İller ve Detaylı Tahmin
      </Link>
    </div>
  );
}

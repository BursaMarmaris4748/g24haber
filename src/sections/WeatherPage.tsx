import { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer, MapPin, Calendar, Clock, CloudLightning, CloudSnow } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

export const TURKEY_PROVINCES = [
    "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Amasya", "Ankara", "Antalya", "Artvin", "Aydın", "Balıkesir",
    "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur", "Bursa", "Çanakkale", "Çankırı", "Çorum", "Denizli",
    "Diyarbakır", "Edirne", "Elazığ", "Erzincan", "Erzurum", "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkari",
    "Hatay", "Isparta", "Mersin", "İstanbul", "İzmir", "Kars", "Kastamonu", "Kayseri", "Kırklareli", "Kırşehir",
    "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa", "Kahramanmaraş", "Mardin", "Muğla", "Muş", "Nevşehir",
    "Niğde", "Ordu", "Rize", "Sakarya", "Samsun", "Siirt", "Sinop", "Sivas", "Tekirdağ", "Tokat",
    "Trabzon", "Tunceli", "Şanlıurfa", "Uşak", "Van", "Yozgat", "Zonguldak", "Aksaray", "Bayburt", "Karaman",
    "Kırıkkale", "Batman", "Şırnak", "Bartın", "Ardahan", "Iğdır", "Yalova", "Karabük", "Kilis", "Osmaniye", "Düzce"
].sort();

interface DetailedWeatherData {
    current: {
        temp: number;
        feelsLike: number;
        humidity: number;
        wind: number;
        condition: string;
        pressure: number;
        uvIndex: number;
        visibility: number;
    };
    forecast: Array<{
        date: string;
        avgTemp: number;
        maxTemp: number;
        minTemp: number;
        condition: string;
        hourly: Array<{
            time: string;
            temp: number;
            condition: string;
            chanceOfRain: number;
        }>;
    }>;
}

interface WeatherPageProps {
    isDark: boolean;
    toggleDark: () => void;
}

export default function WeatherPage({ isDark, toggleDark }: WeatherPageProps) {
    const [selectedCity, setSelectedCity] = useState('İstanbul');
    const [weatherData, setWeatherData] = useState<DetailedWeatherData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchWeather = async (city: string) => {
        setLoading(true);
        setError(null);
        try {
            // Use wttr.in JSON format API
            const res = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
            if (!res.ok) throw new Error('Hava durumu verisi alınamadı');

            const data = await res.json();

            const current = data.current_condition[0];
            const parsedData: DetailedWeatherData = {
                current: {
                    temp: parseInt(current.temp_C),
                    feelsLike: parseInt(current.FeelsLikeC),
                    humidity: parseInt(current.humidity),
                    wind: parseInt(current.windspeedKmph),
                    condition: current.lang_tr?.[0]?.value || current.weatherDesc[0].value,
                    pressure: parseInt(current.pressure),
                    uvIndex: parseInt(current.uvIndex),
                    visibility: parseInt(current.visibility)
                },
                forecast: data.weather.slice(0, 3).map((day: any) => ({
                    date: day.date,
                    avgTemp: parseInt(day.avgtempC),
                    maxTemp: parseInt(day.maxtempC),
                    minTemp: parseInt(day.mintempC),
                    condition: day.hourly[4]?.lang_tr?.[0]?.value || day.hourly[4]?.weatherDesc[0].value, // Midday condition
                    hourly: day.hourly.filter((_: any, i: number) => i % 2 === 0).map((hour: any) => ({ // Get every 6 hours approx (0, 6, 12, 18)
                        time: hour.time === "0" ? "00:00" : `${hour.time.slice(0, -2)}:00`,
                        temp: parseInt(hour.tempC),
                        condition: hour.lang_tr?.[0]?.value || hour.weatherDesc[0].value,
                        chanceOfRain: parseInt(hour.chanceofrain)
                    }))
                }))
            };

            setWeatherData(parsedData);
        } catch (err) {
            setError('Hava durumu bilgileri yüklenirken bir hata oluştu.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWeather(selectedCity);
    }, [selectedCity]);

    const getWeatherIcon = (cond: string, size: number = 24, className: string = "") => {
        const lowCond = cond.toLowerCase();
        if (lowCond.includes('yağmur') || lowCond.includes('rain') || lowCond.includes('sağanak')) return <CloudRain size={size} className={className || "text-blue-500"} />;
        if (lowCond.includes('kar') || lowCond.includes('snow')) return <CloudSnow size={size} className={className || "text-sky-300"} />;
        if (lowCond.includes('gök') || lowCond.includes('thunder')) return <CloudLightning size={size} className={className || "text-purple-500"} />;
        if (lowCond.includes('bulut') || lowCond.includes('cloud') || lowCond.includes('kapalı')) return <Cloud size={size} className={className || "text-gray-400"} />;
        return <Sun size={size} className={className || "text-yellow-500"} />;
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' }).format(date);
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col">
            <Header isDark={isDark} toggleDark={toggleDark} />
            <main className="flex-grow pt-24 pb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Header & City Selector */}
                    <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 dark:border-slate-700 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h1 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <CloudRain className="text-blue-500" size={36} />
                                Detaylı Hava Durumu
                            </h1>
                            <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Türkiye'nin 81 ili için güncel ve 3 günlük hava durumu tahminleri.</p>
                        </div>

                        <div className="w-full md:w-72 relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <MapPin className="h-5 w-5 text-gray-400" />
                            </div>
                            <select
                                value={selectedCity}
                                onChange={(e) => setSelectedCity(e.target.value)}
                                className="block w-full pl-11 pr-10 py-4 text-base border-gray-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm rounded-2xl bg-gray-50 dark:bg-slate-900 text-slate-900 dark:text-white font-bold cursor-pointer appearance-none transition-shadow hover:shadow-md"
                            >
                                {TURKEY_PROVINCES.map(city => (
                                    <option key={city} value={city}>{city}</option>
                                ))}
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20">
                            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                            <p className="text-slate-500 dark:text-slate-400 font-medium animate-pulse">Hava durumu verileri getiriliyor...</p>
                        </div>
                    ) : error || !weatherData ? (
                        <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-8 rounded-3xl text-center font-medium border border-red-100 dark:border-red-800/30">
                            <CloudRain size={48} className="mx-auto mb-4 opacity-50" />
                            <p>{error || 'Veri bulunamadı.'}</p>
                            <button
                                onClick={() => fetchWeather(selectedCity)}
                                className="mt-6 px-6 py-2.5 bg-red-100 dark:bg-red-900/40 hover:bg-red-200 dark:hover:bg-red-900/60 rounded-xl transition-colors font-bold"
                            >
                                Tekrar Dene
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {/* Current Weather Dashboard */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                                {/* Main Info Card */}
                                <div className="lg:col-span-2 bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl p-8 text-white shadow-lg relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-8 opacity-20 filter blur-[2px] group-hover:scale-110 group-hover:blur-none transition-all duration-700">
                                        {getWeatherIcon(weatherData.current.condition, 180, "text-white")}
                                    </div>

                                    <div className="relative z-10">
                                        <div className="flex items-center gap-2 mb-8 bg-white/20 inline-flex px-4 py-1.5 rounded-full backdrop-blur-sm">
                                            <MapPin size={16} />
                                            <span className="font-bold tracking-wide uppercase text-sm">{selectedCity}, Türkiye</span>
                                        </div>

                                        <div className="flex items-end gap-6 mb-6">
                                            <span className="text-8xl font-black tracking-tighter leading-none">{weatherData.current.temp}°</span>
                                            <div className="pb-2">
                                                <span className="block text-3xl font-bold capitalize">{weatherData.current.condition}</span>
                                                <span className="font-medium text-blue-100 mt-1 block">Hissedilen: {weatherData.current.feelsLike}°C</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Detail Metrics */}
                                <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-slate-700 grid grid-cols-2 gap-4 h-full">
                                    <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-4 flex flex-col justify-center">
                                        <Wind className="text-gray-400 mb-2" size={24} />
                                        <span className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Rüzgar</span>
                                        <span className="text-xl font-black text-slate-900 dark:text-white">{weatherData.current.wind} <span className="text-sm font-bold text-gray-400">km/s</span></span>
                                    </div>
                                    <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-4 flex flex-col justify-center">
                                        <Droplets className="text-blue-400 mb-2" size={24} />
                                        <span className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Nem</span>
                                        <span className="text-xl font-black text-slate-900 dark:text-white">%{weatherData.current.humidity}</span>
                                    </div>
                                    <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-4 flex flex-col justify-center">
                                        <Sun className="text-yellow-500 mb-2" size={24} />
                                        <span className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">UV İndeksi</span>
                                        <span className="text-xl font-black text-slate-900 dark:text-white">{weatherData.current.uvIndex} <span className="text-sm font-bold text-gray-400">/ 11</span></span>
                                    </div>
                                    <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-4 flex flex-col justify-center">
                                        <Thermometer className="text-red-400 mb-2" size={24} />
                                        <span className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Basınç</span>
                                        <span className="text-xl font-black text-slate-900 dark:text-white">{weatherData.current.pressure} <span className="text-sm font-bold text-gray-400">hPa</span></span>
                                    </div>
                                </div>
                            </div>

                            {/* 3 Day Forecast */}
                            <div>
                                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                                    <Calendar className="text-blue-500" />
                                    3 Günlük Tahmin
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {weatherData.forecast.map((day, idx) => (
                                        <div key={idx} className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
                                            <div className="pb-4 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center mb-6">
                                                <div>
                                                    <span className="block text-sm font-bold text-blue-500 mb-1">{idx === 0 ? 'Bugün' : idx === 1 ? 'Yarın' : 'Sonraki Gün'}</span>
                                                    <span className="font-bold text-slate-900 dark:text-white">{formatDate(day.date)}</span>
                                                </div>
                                                <div className="bg-slate-50 dark:bg-slate-900/80 p-3 rounded-2xl">
                                                    {getWeatherIcon(day.condition, 32)}
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4 mb-6">
                                                <div className="text-center p-3 bg-red-50 dark:bg-red-900/10 rounded-2xl">
                                                    <span className="block text-xs font-bold text-red-500 dark:text-red-400 mb-1">En Yüksek</span>
                                                    <span className="text-xl font-black text-slate-900 dark:text-white">{day.maxTemp}°</span>
                                                </div>
                                                <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/10 rounded-2xl">
                                                    <span className="block text-xs font-bold text-blue-500 dark:text-blue-400 mb-1">En Düşük</span>
                                                    <span className="text-xl font-black text-slate-900 dark:text-white">{day.minTemp}°</span>
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                                                    <Clock size={14} />
                                                    Saatlik Dağılım
                                                </h4>
                                                {day.hourly.map((hour, hIdx) => (
                                                    <div key={hIdx} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                                                        <span className="text-sm font-bold text-slate-900 dark:text-white w-12">{hour.time}</span>
                                                        <div className="flex items-center gap-2 w-1/3">
                                                            {getWeatherIcon(hour.condition, 16)}
                                                            <span className="text-xs font-medium text-gray-500 capitalize truncate w-full">{hour.condition}</span>
                                                        </div>
                                                        <div className="text-right">
                                                            <span className="text-sm font-black text-slate-900 dark:text-white block">{hour.temp}°</span>
                                                            {hour.chanceOfRain > 0 && <span className="text-[10px] font-bold text-blue-500">% {hour.chanceOfRain} yağış</span>}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}

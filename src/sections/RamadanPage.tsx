import { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, ArrowLeft, Sun, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

interface DayTiming {
    date: {
        readable: string;
        hijri: {
            date: string;
            month: {
                en: string;
                ar: string;
            };
            year: string;
        };
    };
    timings: {
        Imsak: string;
        Sunrise: string;
        Dhuhr: string;
        Asr: string;
        Sunset: string;
        Maghrib: string;
        Isha: string;
    };
}

const CITIES = [
    "Adana", "Adiyaman", "Afyonkarahisar", "Agri", "Aksaray", "Amasya", "Ankara", "Antalya", "Ardahan", "Artvin",
    "Aydin", "Balikesir", "Bartin", "Batman", "Bayburt", "Bilecik", "Bingol", "Bitlis", "Bolu", "Burdur",
    "Bursa", "Canakkale", "Cankiri", "Corum", "Denizli", "Diyarbakir", "Duzce", "Edirne", "Elazig", "Erzincan",
    "Erzurum", "Eskisehir", "Gaziantep", "Giresun", "Gumushane", "Hakkari", "Hatay", "Igdir", "Isparta", "Istanbul",
    "Izmir", "Kahramanmaras", "Karabuk", "Karaman", "Kars", "Kastamonu", "Kayseri", "Kilis", "Kirikkale", "Kirklareli",
    "Kirsehir", "Kocaeli", "Konya", "Kutahya", "Malatya", "Manisa", "Mardin", "Mersin", "Mugla", "Mus",
    "Nevsehir", "Nigde", "Ordu", "Osmaniye", "Rize", "Sakarya", "Samsun", "Sanliurfa", "Siirt", "Sinop",
    "Sivas", "Sirnak", "Tekirdag", "Tokat", "Trabzon", "Tunceli", "Usak", "Van", "Yalova", "Yozgat", "Zonguldak"
];

const TURKISH_DISPLAY_NAMES: Record<string, string> = {
    "Adiyaman": "Adıyaman", "Agri": "Ağrı", "Aydin": "Aydın", "Balikesir": "Balıkesir", "Bartin": "Bartın",
    "Bingol": "Bingöl", "Canakkale": "Çanakkale", "Cankiri": "Çankırı", "Corum": "Çorum", "Diyarbakir": "Diyarbakır",
    "Duzce": "Düzce", "Elazig": "Elazığ", "Eskisehir": "Eskişehir", "Gumushane": "Gümüşhane", "Hakkari": "Hakkâri",
    "Igdir": "Iğdır", "Istanbul": "İstanbul", "Izmir": "İzmir", "Kahramanmaras": "Kahramanmaraş", "Karabuk": "Karabük",
    "Kirsehir": "Kırşehir", "Kirikkale": "Kırıkkale", "Kirklareli": "Kırklareli", "Kutahya": "Kütahya", "Mugla": "Muğla",
    "Mus": "Muş", "Nevsehir": "Nevşehir", "Nigde": "Niğde", "Sanliurfa": "Şanlıurfa", "Sirnak": "Şırnak",
    "Tekirdag": "Tekirdağ", "Usak": "Uşak"
};

const getDisplayName = (city: string) => TURKISH_DISPLAY_NAMES[city] || city;

// Helper to sort cities alphabetically by their Turkish display names
const sortedCities = [...CITIES].sort((a, b) => getDisplayName(a).localeCompare(getDisplayName(b), 'tr'));

const translateDate = (dateStr: string) => {
    const months: Record<string, string> = {
        "Jan": "Ocak", "Feb": "Şubat", "Mar": "Mart", "Apr": "Nisan", "May": "Mayıs", "Jun": "Haziran",
        "Jul": "Temmuz", "Aug": "Ağustos", "Sep": "Eylül", "Oct": "Ekim", "Nov": "Kasım", "Dec": "Aralık"
    };
    let translated = dateStr;
    Object.keys(months).forEach(en => {
        if (translated.includes(en)) {
            translated = translated.replace(en, months[en]);
        }
    });
    return translated;
};

export default function RamadanPage({ isDark, toggleDark }: { isDark: boolean; toggleDark: () => void }) {
    const [selectedCity, setSelectedCity] = useState('Istanbul');
    const [monthlyData, setMonthlyData] = useState<DayTiming[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMonthlyTimings = async () => {
            setLoading(true);
            try {
                const currentDate = new Date();
                const year = currentDate.getFullYear();
                const month = currentDate.getMonth() + 1;

                const response = await fetch(`https://api.aladhan.com/v1/calendarByCity/${year}/${month}?city=${selectedCity}&country=Turkey&method=13`);
                const data = await response.json();

                if (data && data.data) {
                    setMonthlyData(data.data);
                }
            } catch (error) {
                console.error("Failed to fetch monthly prayer times:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchMonthlyTimings();
    }, [selectedCity]);

    // Strip timezone details like (EEST) from time
    const cleanTime = (timeStr: string) => timeStr.split(' ')[0];

    const todayStr = new Date().getDate().toString().padStart(2, '0');

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-slate-950 flex flex-col">
            <Header isDark={isDark} toggleDark={toggleDark} />

            <main className="flex-1 pt-24 pb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Header & Breadcrumb */}
                    <div className="mb-8 space-y-4">
                        <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 transition-colors">
                            <ArrowLeft size={16} />
                            Ana Sayfaya Dön
                        </Link>
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                            <div>
                                <h1 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight flex items-center gap-3">
                                    <Moon className="text-emerald-500 fill-emerald-500" size={36} />
                                    Ramazan İmsakiyesi
                                </h1>
                                <p className="mt-2 text-gray-600 dark:text-gray-400">Türkiye'nin 81 ili için anlık ve aylık namaz vakitleri ile iftar/sahur saatleri.</p>
                            </div>

                            {/* City Selector */}
                            <div className="w-full md:w-72 bg-white dark:bg-slate-900 p-2 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
                                <MapPin className="text-emerald-600 dark:text-emerald-400 ml-2 shrink-0" size={20} />
                                <select
                                    value={selectedCity}
                                    onChange={(e) => setSelectedCity(e.target.value)}
                                    className="w-full bg-transparent border-none text-gray-900 dark:text-white font-bold text-lg focus:ring-0 cursor-pointer appearance-none outline-none py-2"
                                >
                                    {sortedCities.map(city => (
                                        <option key={city} value={city} className="text-gray-900">
                                            {getDisplayName(city)}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Table Area */}
                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-xl overflow-hidden">
                        {/* Desktop Table */}
                        <div className="overflow-x-auto no-scrollbar hidden md:block">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gradient-to-r from-emerald-900 to-emerald-800 text-white border-b border-emerald-950">
                                        <th className="py-4 px-6 font-bold text-sm uppercase tracking-widest rounded-tl-3xl"><Calendar size={16} className="inline mr-2 -mt-0.5 opacity-70" />Tarih</th>
                                        <th className="py-4 px-4 font-bold text-sm uppercase tracking-widest text-emerald-200">İmsak</th>
                                        <th className="py-4 px-4 font-bold text-sm uppercase tracking-widest text-white/70">Güneş</th>
                                        <th className="py-4 px-4 font-bold text-sm uppercase tracking-widest text-white/70">Öğle</th>
                                        <th className="py-4 px-4 font-bold text-sm uppercase tracking-widest text-white/70">İkindi</th>
                                        <th className="py-4 px-4 font-bold text-sm uppercase tracking-widest text-emerald-200">Akşam (İftar)</th>
                                        <th className="py-4 px-6 font-bold text-sm uppercase tracking-widest text-white/70 rounded-tr-3xl">Yatsı</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading ? (
                                        <tr>
                                            <td colSpan={7} className="py-20 text-center">
                                                <div className="inline-block w-8 h-8 rounded-full border-4 border-emerald-600 border-t-transparent animate-spin"></div>
                                                <p className="mt-4 text-gray-500 font-medium animate-pulse">Vakitler Yükleniyor...</p>
                                            </td>
                                        </tr>
                                    ) : (
                                        monthlyData.map((day, idx) => {
                                            const isToday = day.date.readable.startsWith(todayStr); // Very basic current day highlight
                                            return (
                                                <tr key={idx} className={`border-b border-gray-100 dark:border-slate-800/50 hover:bg-emerald-50 dark:hover:bg-slate-800/50 transition-colors ${isToday ? 'bg-emerald-50 dark:bg-emerald-900/20 shadow-inner' : ''}`}>
                                                    <td className="py-4 px-6">
                                                        <div className="flex items-center gap-3">
                                                            {isToday ? <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> : <span className="w-2 h-2 rounded-full bg-gray-300 dark:bg-slate-700" />}
                                                            <div>
                                                                <p className={`font-bold ${isToday ? 'text-emerald-700 dark:text-emerald-400' : 'text-gray-900 dark:text-gray-200'}`}>{translateDate(day.date.readable)}</p>
                                                                <p className="text-xs text-gray-500 dark:text-gray-500">{day.date.hijri.date} {day.date.hijri.month.en} {day.date.hijri.year} Hicri</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className={`py-4 px-4 font-bold text-lg tabular-nums ${isToday ? 'text-emerald-700 dark:text-emerald-400' : 'text-gray-900 dark:text-gray-200'}`}>{cleanTime(day.timings.Imsak)}</td>
                                                    <td className="py-4 px-4 font-medium text-gray-600 dark:text-gray-400 tabular-nums">{cleanTime(day.timings.Sunrise)}</td>
                                                    <td className="py-4 px-4 font-medium text-gray-600 dark:text-gray-400 tabular-nums">{cleanTime(day.timings.Dhuhr)}</td>
                                                    <td className="py-4 px-4 font-medium text-gray-600 dark:text-gray-400 tabular-nums">{cleanTime(day.timings.Asr)}</td>
                                                    <td className={`py-4 px-4 font-bold text-lg tabular-nums flex items-center gap-2 ${isToday ? 'text-emerald-700 dark:text-emerald-400' : 'text-gray-900 dark:text-gray-200'}`}>
                                                        {cleanTime(day.timings.Maghrib)}
                                                        {isToday && <Clock size={14} className="text-emerald-500 inline" />}
                                                    </td>
                                                    <td className="py-4 px-6 font-medium text-gray-600 dark:text-gray-400 tabular-nums">{cleanTime(day.timings.Isha)}</td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile Cards */}
                        <div className="md:hidden">
                            <div className="bg-emerald-900 text-white px-4 py-3 font-bold text-sm tracking-widest flex items-center gap-2 sticky top-16 z-10 shadow-md">
                                <Calendar size={16} /> Aylık Takvim
                            </div>
                            {loading ? (
                                <div className="py-20 text-center">
                                    <div className="inline-block w-8 h-8 rounded-full border-4 border-emerald-600 border-t-transparent animate-spin"></div>
                                    <p className="mt-4 text-gray-500 font-medium animate-pulse">Vakitler Yükleniyor...</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-gray-100 dark:divide-slate-800">
                                    {monthlyData.map((day, idx) => {
                                        const isToday = day.date.readable.startsWith(todayStr);
                                        return (
                                            <div key={idx} className={`p-4 ${isToday ? 'bg-emerald-50/50 dark:bg-emerald-900/10' : ''}`}>
                                                <div className="flex items-center justify-between mb-4 border-b border-gray-100 dark:border-slate-800 pb-3">
                                                    <div className="flex items-center gap-2">
                                                        {isToday && <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />}
                                                        <div>
                                                            <h3 className={`font-bold ${isToday ? 'text-emerald-700 dark:text-emerald-400' : 'text-gray-900 dark:text-white'}`}>{translateDate(day.date.readable)}</h3>
                                                            <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-0.5">{day.date.hijri.date} {day.date.hijri.month.en}</p>
                                                        </div>
                                                    </div>
                                                    {isToday && <span className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">Bugün</span>}
                                                </div>

                                                <div className="grid grid-cols-2 gap-y-4 gap-x-2">
                                                    <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-3 flex flex-col justify-center relative overflow-hidden group">
                                                        <Sun size={48} className="absolute -right-3 -top-3 text-gray-200 dark:text-slate-700 opacity-50 group-hover:rotate-45 transition-transform" />
                                                        <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">İmsak</span>
                                                        <span className="text-xl font-black text-emerald-700 dark:text-emerald-400">{cleanTime(day.timings.Imsak)}</span>
                                                    </div>
                                                    <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-3 flex flex-col justify-center relative overflow-hidden group">
                                                        <Moon size={48} className="absolute -right-3 -top-3 text-gray-200 dark:text-slate-700 opacity-50 group-hover:-rotate-12 transition-transform" />
                                                        <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Akşam (İftar)</span>
                                                        <span className="text-xl font-black text-emerald-700 dark:text-emerald-400">{cleanTime(day.timings.Maghrib)}</span>
                                                    </div>

                                                    <div className="col-span-2 pt-2 flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 border-t border-gray-100 dark:border-slate-800">
                                                        <div className="flex flex-col"><span className="text-[10px] opacity-60">Güneş</span><span className="font-bold">{cleanTime(day.timings.Sunrise)}</span></div>
                                                        <div className="flex flex-col"><span className="text-[10px] opacity-60">Öğle</span><span className="font-bold">{cleanTime(day.timings.Dhuhr)}</span></div>
                                                        <div className="flex flex-col"><span className="text-[10px] opacity-60">İkindi</span><span className="font-bold">{cleanTime(day.timings.Asr)}</span></div>
                                                        <div className="flex flex-col"><span className="text-[10px] opacity-60">Yatsı</span><span className="font-bold">{cleanTime(day.timings.Isha)}</span></div>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
}

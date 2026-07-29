import { useState, useEffect } from 'react';
import { Moon, MapPin, ChevronRight, CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PrayerTimes {
    Imsak: string;
    Gunes: string;
    Ogle: string;
    Ikindi: string;
    Aksam: string;
    Yatsi: string;
}

export default function RamadanWidget() {
    const [times, setTimes] = useState<PrayerTimes | null>(null);
    const [loading, setLoading] = useState(true);
    const [city] = useState('İstanbul');
    const [nextEvent, setNextEvent] = useState<{ name: string; time: string; remaining: string } | null>(null);

    // Check visibility setting
    const [isVisible, setIsVisible] = useState(() => {
        const stored = localStorage.getItem('showRamadanWidget');
        return stored !== null ? JSON.parse(stored) : true;
    });

    useEffect(() => {
        const handleStorageChange = () => {
            const stored = localStorage.getItem('showRamadanWidget');
            setIsVisible(stored !== null ? JSON.parse(stored) : true);
        };
        window.addEventListener('storage', handleStorageChange);
        // Interval to poll local storage since same-window changes don't trigger 'storage' event
        const intervalId = setInterval(handleStorageChange, 1000);
        return () => {
            window.removeEventListener('storage', handleStorageChange);
            clearInterval(intervalId);
        };
    }, []);

    useEffect(() => {
        if (!isVisible) return;
        const fetchTimes = async () => {
            try {
                const response = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Turkey&method=13`);
                const data = await response.json();

                if (data && data.data && data.data.timings) {
                    const t = data.data.timings;
                    setTimes({
                        Imsak: t.Imsak,
                        Gunes: t.Sunrise,
                        Ogle: t.Dhuhr,
                        Ikindi: t.Asr,
                        Aksam: t.Maghrib,
                        Yatsi: t.Isha
                    });
                }
            } catch (error) {
                console.error("Failed to fetch prayer times:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTimes();
    }, [city, isVisible]);

    useEffect(() => {
        if (!times) return;

        const calculateNextEvent = () => {
            const now = new Date();
            const currentHour = now.getHours();
            const currentMin = now.getMinutes();
            const currentTimeStr = `${currentHour.toString().padStart(2, '0')}:${currentMin.toString().padStart(2, '0')}`;

            let targetName = 'İftar';
            let targetTimeStr = times.Aksam;

            if (currentTimeStr >= times.Aksam || currentTimeStr < times.Imsak) {
                targetName = 'Sahur';
                targetTimeStr = times.Imsak;
            }

            const [targetH, targetM] = targetTimeStr.split(':').map(Number);

            let targetDate = new Date();
            targetDate.setHours(targetH, targetM, 0, 0);

            // If targeting Sahur and current time is past Iftar, it means sahur is tomorrow
            if (targetName === 'Sahur' && currentHour >= parseInt(times.Aksam.split(':')[0])) {
                targetDate.setDate(targetDate.getDate() + 1);
            }

            const diffMs = targetDate.getTime() - new Date().getTime();
            if (diffMs > 0) {
                const h = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
                const m = Math.floor((diffMs / 1000 / 60) % 60);
                const s = Math.floor((diffMs / 1000) % 60);

                setNextEvent({
                    name: targetName,
                    time: targetTimeStr,
                    remaining: `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
                });
            }
        };

        calculateNextEvent();
        const timer = setInterval(calculateNextEvent, 1000);
        return () => clearInterval(timer);
    }, [times]);

    if (!isVisible) return null;

    return (
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-green-900 border-b border-emerald-950/50 shadow-inner">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 md:py-3">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">

                    {/* Header & Location */}
                    <div className="flex items-center justify-between w-full md:w-auto">
                        <div className="flex items-center gap-3">
                            <Moon className="text-emerald-400 shrink-0" size={24} />
                            <div>
                                <h3 className="text-white font-bold text-sm md:text-base leading-tight flex items-center gap-2">
                                    Ramazan İmsakiyesi
                                </h3>
                                <div className="flex items-center gap-1 text-emerald-200/80 text-xs">
                                    <MapPin size={10} />
                                    <span>{city}</span>
                                </div>
                            </div>
                        </div>
                        {/* Mobile Details Link */}
                        <Link to="/ramazan-imsakiyesi" className="md:hidden flex items-center gap-1.5 bg-emerald-800/50 text-emerald-300 hover:bg-emerald-700/50 hover:text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors">
                            <CalendarDays size={14} />
                            Tüm İller
                        </Link>
                    </div>

                    {/* Timings */}
                    {loading ? (
                        <div className="text-emerald-200/60 text-sm animate-pulse">Vakitler yükleniyor...</div>
                    ) : times ? (
                        <div className="flex flex-1 items-center justify-center md:justify-end gap-3 md:gap-8 overflow-x-auto no-scrollbar w-full">

                            {/* Main Countdown */}
                            {nextEvent && (
                                <div className="flex items-center gap-4 bg-black/20 rounded-full px-4 py-1.5 border border-white/10 shrink-0">
                                    <div className="text-right">
                                        <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">{nextEvent.name}a Kalan</p>
                                        <p className="text-white font-mono font-bold text-base md:text-lg tabular-nums leading-none tracking-tight">
                                            {nextEvent.remaining}
                                        </p>
                                    </div>
                                    <div className="h-8 w-px bg-white/10 mx-1"></div>
                                    <div>
                                        <p className="text-[10px] text-emerald-300/80 font-bold uppercase tracking-wider">{nextEvent.name} Vakti</p>
                                        <p className="text-emerald-100 font-bold text-base md:text-lg leading-none">{nextEvent.time}</p>
                                    </div>
                                </div>
                            )}

                            {/* Smaller Timings info */}
                            <div className="hidden lg:flex items-center gap-6 shrink-0 text-center">
                                <div>
                                    <p className="text-[10px] text-white/50 uppercase tracking-wider font-bold mb-0.5">İmsak</p>
                                    <p className="text-white/90 font-bold text-sm tracking-wide">{times.Imsak}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-white/50 uppercase tracking-wider font-bold mb-0.5">Akşam</p>
                                    <p className="text-white/90 font-bold text-sm tracking-wide">{times.Aksam}</p>
                                </div>
                                <div className="pl-4 border-l border-emerald-800/50 self-stretch flex items-center">
                                    <Link to="/ramazan-imsakiyesi" className="group flex items-center gap-2 bg-emerald-800/50 hover:bg-emerald-700 hover:shadow-inner px-4 py-2 rounded-xl transition-all" title="Detaylı İmsakiye Sayfası">
                                        <CalendarDays size={16} className="text-emerald-400 group-hover:text-white transition-colors" />
                                        <span className="text-xs font-bold text-emerald-100 group-hover:text-white">Detaylı İmsakiye</span>
                                        <ChevronRight size={14} className="text-emerald-400 group-hover:text-white transition-colors" />
                                    </Link>
                                </div>
                            </div>

                        </div>
                    ) : (
                        <div className="text-red-300 text-xs">Vakitler alınamadı!</div>
                    )}

                </div>
            </div>
        </div>
    );
}

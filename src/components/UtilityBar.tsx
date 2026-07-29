import { Sun, TrendingUp, TrendingDown, MapPin, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function UtilityBar() {
    return (
        <div className="bg-gray-100 dark:bg-slate-800/80 border-b border-gray-200 dark:border-slate-700/50 py-1.5 hidden md:block">
            <div className="max-w-7xl mx-auto px-4 flex items-center justify-between text-xs">

                {/* Economy Strip */}
                <div className="flex items-center gap-6 text-gray-700 dark:text-gray-300">
                    <Link to="/ekonomi/hesaplama-araclari" className="flex items-center gap-2 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                        <span className="font-bold">BIST 100</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-0.5">11.450 <TrendingUp size={12} /></span>
                    </Link>
                    <Link to="/ekonomi/hesaplama-araclari" className="flex items-center gap-2 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                        <span className="font-bold">USD</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-0.5">34.20 <TrendingUp size={12} /></span>
                    </Link>
                    <Link to="/ekonomi/hesaplama-araclari" className="flex items-center gap-2 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                        <span className="font-bold">EUR</span>
                        <span className="text-red-500 dark:text-red-400 font-bold flex items-center gap-0.5">36.15 <TrendingDown size={12} /></span>
                    </Link>
                    <Link to="/ekonomi/hesaplama-araclari" className="flex items-center gap-2 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                        <span className="font-bold">ALTIN</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-0.5">2.950 <TrendingUp size={12} /></span>
                    </Link>
                </div>

                {/* Weather & Ramadan Strip */}
                <div className="flex items-center gap-5 pl-5 text-gray-700 dark:text-gray-300">
                    <Link to="/hava-durumu" className="flex items-center gap-2 hover:text-orange-500 transition-colors">
                        <MapPin size={12} className="text-gray-400" />
                        <span className="font-bold">İstanbul</span>
                        <Sun size={14} className="text-orange-500" />
                        <span className="font-bold text-gray-900 dark:text-white">16°C</span>
                    </Link>

                    <div className="w-px h-3 bg-gray-300 dark:bg-slate-600"></div>

                    <Link to="/ramazan-imsakiyesi" className="flex items-center gap-2 hover:text-emerald-600 transition-colors">
                        <Moon size={14} className="text-emerald-500" />
                        <span className="font-bold tracking-wide">DETAYLI İMSAKİYE</span>
                    </Link>
                </div>

            </div>
        </div>
    );
}

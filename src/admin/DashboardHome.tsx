import { Newspaper, Eye, TrendingUp, Heart, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data
const stats = [
    { label: 'Toplam Haber', value: '1,248', change: '+12', icon: Newspaper, color: 'bg-blue-500' },
    { label: 'Bugün Eklenen', value: '8', change: '+3', icon: TrendingUp, color: 'bg-green-500' },
    { label: 'Toplam Okuma', value: '45.2K', change: '+2.1K', icon: Eye, color: 'bg-purple-500' },
    { label: 'Toplam Tepki', value: '3,890', change: '+156', icon: Heart, color: 'bg-red-500' },
];

const chartData = [
    { name: 'Pzt', okuma: 2400, tepki: 400 },
    { name: 'Sal', okuma: 1398, tepki: 300 },
    { name: 'Çar', okuma: 3800, tepki: 520 },
    { name: 'Per', okuma: 3908, tepki: 610 },
    { name: 'Cum', okuma: 4800, tepki: 780 },
    { name: 'Cmt', okuma: 3490, tepki: 430 },
    { name: 'Paz', okuma: 4300, tepki: 590 },
];

const topRead = [
    { title: "Cumhurbaşkanı Erdoğan'dan çevre zirvesinde açıklamalar", reads: '12.4K', category: 'Gündem' },
    { title: "Ankara'da yeni metro hattı projesi onaylandı", reads: '8.7K', category: 'Ankara' },
    { title: 'Fenerbahçe, Avrupa kupasında büyük zafer', reads: '7.2K', category: 'Spor' },
    { title: 'Yapay zeka sektörde devrim yaratıyor', reads: '5.1K', category: 'Teknoloji' },
    { title: 'Döviz kurlarında son durum ve analizler', reads: '4.8K', category: 'Ekonomi' },
];

const topReactions = [
    { title: 'İstanbul trafiğine yeni düzenleme', reactions: 342, emoji: '😡' },
    { title: 'Emekli maaşlarına yapılan zam açıklandı', reactions: 287, emoji: '😮' },
    { title: 'Deprem bölgesinde yeniden yapılanma', reactions: 215, emoji: '😢' },
    { title: 'Milli Takım dünya kupasına katılım hakkı kazandı', reactions: 198, emoji: '👍' },
    { title: 'Sağlık sektöründe yeni reform paketi', reactions: 156, emoji: '🤔' },
];

export default function DashboardHome() {
    return (
        <div className="space-y-6">
            {/* Page Title */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">G24 Haber yönetim paneline hoş geldiniz</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-gray-200 dark:border-slate-800 hover:shadow-lg transition-shadow"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div className={`${stat.color} p-2.5 rounded-xl text-white`}>
                                <stat.icon size={18} />
                            </div>
                            <span className="text-xs font-semibold text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400 px-2 py-1 rounded-lg">
                                {stat.change}
                            </span>
                        </div>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Chart */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-gray-200 dark:border-slate-800">
                <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Haftalık Etkileşim</h2>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                            <defs>
                                <linearGradient id="colorOkuma" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorTepki" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:opacity-20" />
                            <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(15,23,42,0.9)',
                                    border: 'none',
                                    borderRadius: '12px',
                                    color: '#fff',
                                    fontSize: '12px',
                                }}
                            />
                            <Area type="monotone" dataKey="okuma" stroke="#3b82f6" fillOpacity={1} fill="url(#colorOkuma)" strokeWidth={2} />
                            <Area type="monotone" dataKey="tepki" stroke="#ef4444" fillOpacity={1} fill="url(#colorTepki)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex items-center gap-6 mt-3 text-xs text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Okuma</span>
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Tepki</span>
                </div>
            </div>

            {/* Two-column lists */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Top Read */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-gray-200 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-semibold text-gray-900 dark:text-white">En Çok Okunan</h2>
                        <Eye size={16} className="text-gray-400" />
                    </div>
                    <div className="space-y-3">
                        {topRead.map((item, i) => (
                            <div key={i} className="flex items-center gap-3 group cursor-pointer">
                                <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-gray-500 dark:text-gray-400">
                                    {i + 1}
                                </span>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                                        {item.title}
                                    </p>
                                    <span className="text-xs text-gray-400">{item.category}</span>
                                </div>
                                <div className="flex items-center gap-1 text-xs font-semibold text-gray-500 dark:text-gray-400">
                                    {item.reads}
                                    <ArrowUpRight size={12} className="text-green-500" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Reactions */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-gray-200 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-semibold text-gray-900 dark:text-white">En Çok Tepki Alan</h2>
                        <Heart size={16} className="text-gray-400" />
                    </div>
                    <div className="space-y-3">
                        {topReactions.map((item, i) => (
                            <div key={i} className="flex items-center gap-3 group cursor-pointer">
                                <span className="text-lg">{item.emoji}</span>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                                        {item.title}
                                    </p>
                                </div>
                                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                                    {item.reactions} tepki
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

import { useState, useEffect } from 'react';
import {
    X,
    Activity,
    Users,
    ListRestart,
    Timer
} from 'lucide-react';

interface MatchDetailsProps {
    matchId: string;
    leagueId: string;
    onClose: () => void;
}

export default function MatchDetails({ matchId, leagueId, onClose }: MatchDetailsProps) {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'stats' | 'lineups' | 'events'>('stats');

    useEffect(() => {
        const fetchDetails = async () => {
            // Only show loading on initial fetch
            if (!data) setLoading(true);
            try {
                const res = await fetch(`https://site.api.espn.com/apis/site/v2/sports/soccer/${leagueId}/summary?event=${matchId}`);
                const result = await res.json();
                setData(result);
            } catch (error) {
                console.error('ESPN Summary API Error:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();

        // Auto-update every 30 seconds
        const interval = setInterval(fetchDetails, 30000);
        return () => clearInterval(interval);
    }, [matchId, leagueId]);

    if (loading) {
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[2.5rem] p-12 text-center overflow-hidden relative border border-gray-100 dark:border-slate-800 shadow-2xl">
                    <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-6" />
                    <p className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest animate-pulse">Detaylar Yükleniyor...</p>
                </div>
            </div>
        );
    }

    if (!data) return null;

    const header = data.header;
    const comps = header.competitions[0];
    const teams = comps.competitors;
    const stats = data.boxscore?.teams;
    const lineups = data.boxscore?.players;
    const plays = data.plays || [];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-[2.5rem] shadow-2xl overflow-hidden relative animate-in fade-in zoom-in duration-300 border border-gray-100 dark:border-slate-800 my-auto">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 bg-slate-100/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-700 rounded-full transition-all z-20 group shadow-sm"
                >
                    <X size={20} className="text-slate-600 dark:text-slate-400 group-hover:scale-110 transition-transform" />
                </button>

                {/* Scoreboard Header */}
                <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 md:p-12 text-white relative">
                    <div className="absolute inset-0 opacity-10 pointer-events-none"
                        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}
                    />

                    <div className="relative z-10 flex flex-col items-center gap-8">
                        {/* League & Status */}
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">
                                {header.league?.name || 'Lig Bilgisi'}
                            </span>
                            <div className="flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/10 backdrop-blur-md">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-white/80">
                                    {comps.status.type.state === 'pre'
                                        ? new Intl.DateTimeFormat('tr-TR', {
                                            day: '2-digit',
                                            month: 'long',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                            timeZone: 'Europe/Istanbul'
                                        }).format(new Date(comps.date))
                                        : comps.status.type.detail}
                                </span>
                            </div>
                        </div>

                        {/* Teams & Score */}
                        <div className="flex items-center justify-between w-full max-w-md gap-6">
                            {/* Home */}
                            <div className="flex flex-col items-center gap-3 flex-1">
                                <div className="p-4 bg-white/5 rounded-3xl border border-white/10 drop-shadow-2xl backdrop-blur-sm">
                                    <img src={teams[0].team.logos?.[0]?.href} alt="" className="w-12 md:w-16 h-12 md:h-16 object-contain" />
                                </div>
                                <span className="text-center text-xs md:text-sm font-black uppercase tracking-tighter leading-tight drop-shadow-md">
                                    {teams[0].team.displayName}
                                </span>
                            </div>

                            {/* Score */}
                            <div className="flex flex-col items-center gap-1">
                                <div className="flex items-center gap-4">
                                    <span className="text-4xl md:text-6xl font-black tracking-tighter bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                                        {teams[0].score || 0}
                                    </span>
                                    <span className="text-2xl md:text-4xl font-black text-white/10">-</span>
                                    <span className="text-4xl md:text-6xl font-black tracking-tighter bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                                        {teams[1].score || 0}
                                    </span>
                                </div>
                            </div>

                            {/* Away */}
                            <div className="flex flex-col items-center gap-3 flex-1">
                                <div className="p-4 bg-white/5 rounded-3xl border border-white/10 drop-shadow-2xl backdrop-blur-sm">
                                    <img src={teams[1].team.logos?.[0]?.href} alt="" className="w-12 md:w-16 h-12 md:h-16 object-contain" />
                                </div>
                                <span className="text-center text-xs md:text-sm font-black uppercase tracking-tighter leading-tight drop-shadow-md">
                                    {teams[1].team.displayName}
                                </span>
                            </div>
                        </div>

                        {/* Venue */}
                        <div className="flex items-center gap-2 text-white/40 text-[10px] font-bold uppercase tracking-widest mt-2">
                            <Timer size={12} />
                            <span>{comps.venue?.fullName}</span>
                        </div>
                    </div>
                </div>

                {/* Content Tabs */}
                <div className="p-6 md:p-8">
                    <div className="flex items-center gap-2 p-1.5 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-gray-100 dark:border-slate-800 mb-8">
                        <button
                            onClick={() => setActiveTab('stats')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${activeTab === 'stats' ? 'bg-white dark:bg-slate-700 text-orange-600 dark:text-orange-400 shadow-xl shadow-slate-200/50 dark:shadow-none' : 'text-gray-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
                        >
                            <Activity size={14} />
                            İstatistik
                        </button>
                        <button
                            onClick={() => setActiveTab('lineups')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${activeTab === 'lineups' ? 'bg-white dark:bg-slate-700 text-orange-600 dark:text-orange-400 shadow-xl shadow-slate-200/50 dark:shadow-none' : 'text-gray-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
                        >
                            <Users size={14} />
                            Kadrolar
                        </button>
                        <button
                            onClick={() => setActiveTab('events')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${activeTab === 'events' ? 'bg-white dark:bg-slate-700 text-orange-600 dark:text-orange-400 shadow-xl shadow-slate-200/50 dark:shadow-none' : 'text-gray-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
                        >
                            <ListRestart size={14} />
                            Olaylar
                        </button>
                    </div>

                    {/* Tab Panels */}
                    <div className="min-h-[400px] max-h-[500px] overflow-y-auto no-scrollbar pb-8">
                        {activeTab === 'stats' && (
                            <div className="space-y-6 animate-in fade-in duration-500">
                                {stats && stats[0]?.statistics?.length > 0 ? (
                                    stats[0].statistics.map((stat: any, idx: number) => {
                                        const homeVal = parseFloat(stat.displayValue);
                                        const awayVal = parseFloat(stats[1].statistics[idx].displayValue);
                                        const total = homeVal + awayVal;
                                        const homePercent = total > 0 ? (homeVal / total) * 100 : 50;

                                        return (
                                            <div key={stat.name} className="space-y-2 group">
                                                <div className="flex justify-between text-[11px] font-black text-slate-800 dark:text-slate-200 uppercase tracking-tighter">
                                                    <span className="w-12">{stat.displayValue}</span>
                                                    <span className="text-gray-400 dark:text-gray-500 group-hover:text-orange-500 transition-colors">{stat.label}</span>
                                                    <span className="w-12 text-right">{stats[1].statistics[idx].displayValue}</span>
                                                </div>
                                                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800/50 rounded-full overflow-hidden flex">
                                                    <div
                                                        className="h-full bg-orange-500 transition-all duration-1000 ease-out"
                                                        style={{ width: `${homePercent}%` }}
                                                    />
                                                    <div className="h-full w-0.5 bg-white/20" />
                                                    <div
                                                        className="flex-1 bg-slate-300 dark:bg-slate-600/50"
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-24 text-gray-400">
                                        <Activity size={48} className="opacity-10 mb-4" />
                                        <p className="text-xs font-bold uppercase tracking-widest text-gray-400/50">İstatistik bulunamadı</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'lineups' && (
                            <div className="animate-in fade-in duration-500">
                                {lineups?.[0]?.statistics?.[0]?.athletes?.length > 0 || lineups?.[1]?.statistics?.[0]?.athletes?.length > 0 ? (
                                    <div className="grid grid-cols-2 gap-8">
                                        {[0, 1].map((idx) => (
                                            <div key={idx} className="space-y-6">
                                                <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-gray-100 dark:border-slate-800">
                                                    <img src={teams[idx].team.logos?.[0]?.href} alt="" className="w-6 h-6 object-contain" />
                                                    <h4 className="text-[10px] font-black uppercase tracking-tighter text-slate-800 dark:text-white truncate">
                                                        {teams[idx].team.shortDisplayName}
                                                    </h4>
                                                </div>
                                                <div className="space-y-3">
                                                    {lineups?.[idx]?.statistics?.[0]?.athletes?.slice(0, 11).map((player: any) => (
                                                        <div key={player.athlete.id} className="flex items-center gap-3 text-xs font-bold text-gray-600 dark:text-gray-300 group hover:translate-x-1 transition-transform">
                                                            <span className="w-7 h-7 flex items-center justify-center bg-slate-100 dark:bg-slate-800 rounded-lg text-[10px] font-black text-slate-400 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                                                                {player.athlete.jersey || '-'}
                                                            </span>
                                                            <span className="truncate group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{player.athlete.displayName}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-24 text-gray-400">
                                        <Users size={48} className="opacity-10 mb-4" />
                                        <p className="text-xs font-bold uppercase tracking-widest text-gray-400/50">İlk 11'ler henüz açıklanmadı</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'events' && (
                            <div className="space-y-4 animate-in fade-in duration-500">
                                {plays.length > 0 ? (
                                    plays.map((play: any, idx: number) => (
                                        <div key={idx} className="flex gap-4 p-5 rounded-[1.5rem] bg-slate-50 dark:bg-slate-800/20 border border-gray-50 dark:border-slate-800 hover:border-orange-500/20 transition-all group">
                                            <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center text-[11px] font-black text-slate-800 dark:text-white border border-gray-100 dark:border-slate-700 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-400 transition-all shadow-sm">
                                                {play.clock?.displayValue || "0'"}
                                            </div>
                                            <div className="flex-1 space-y-1.5">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-[10px] font-black text-orange-600 dark:text-orange-400 uppercase tracking-tighter opacity-60">
                                                        {play.sortingValue > 0 ? 'MAÇ OLAYI' : 'MAÇ BAŞI'}
                                                    </span>
                                                </div>
                                                <p className="text-[13px] font-bold text-slate-800 dark:text-slate-200 leading-relaxed">
                                                    {play.text}
                                                </p>
                                            </div>
                                        </div>
                                    )).reverse()
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-24 text-gray-400">
                                        <ListRestart size={48} className="opacity-10 mb-4" />
                                        <p className="text-xs font-bold uppercase tracking-widest text-gray-400/50">
                                            {comps.status.type.state === 'pre' ? 'Maç henüz başlamadı' : 'Henüz önemli bir olay gerçekleşmedi'}
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

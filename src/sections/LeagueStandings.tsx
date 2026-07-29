import { useState, useEffect } from 'react';
import {
    LayoutList,
    ChevronRight
} from 'lucide-react';

interface StandingEntry {
    team: {
        id: string;
        displayName: string;
        logo: string;
    };
    stats: {
        rank: number;
        gp: number;
        w: number;
        d: number;
        l: number;
        gd: string;
        pts: number;
    };
}

interface Props {
    leagueId: string;
}

export default function LeagueStandings({ leagueId }: Props) {
    const [standings, setStandings] = useState<StandingEntry[] | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStandings = async () => {
            setLoading(true);
            try {
                const res = await fetch(`https://site.api.espn.com/apis/v2/sports/soccer/${leagueId}/standings`);
                const data = await res.json();

                // ESPN API returns standings in children[0].standings.entries
                const entries = data.children?.[0]?.standings?.entries || [];

                const processed = entries.map((entry: any) => {
                    const statsMap: any = {};
                    entry.stats.forEach((s: any) => {
                        statsMap[s.name] = s.displayValue;
                    });

                    return {
                        team: {
                            id: entry.team.id,
                            displayName: entry.team.displayName,
                            logo: entry.team.logos?.[0]?.href || ''
                        },
                        stats: {
                            rank: parseInt(statsMap.rank || '0'),
                            gp: parseInt(statsMap.gamesPlayed || '0'),
                            w: parseInt(statsMap.wins || '0'),
                            d: parseInt(statsMap.ties || '0'),
                            l: parseInt(statsMap.losses || '0'),
                            gd: statsMap.pointDifferential || '0',
                            pts: parseInt(statsMap.points || '0')
                        }
                    };
                });

                setStandings(processed);
            } catch (error) {
                console.error('ESPN Standings API Error:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStandings();
    }, [leagueId]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest animate-pulse">Puan Durumu Yükleniyor...</p>
            </div>
        );
    }

    if (!standings || standings.length === 0) {
        return (
            <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-3xl border border-dashed border-gray-200 dark:border-slate-700">
                <LayoutList size={40} className="mx-auto text-gray-300 mb-4" />
                <p className="text-sm font-bold text-gray-500">Puan durumu verisi bulunamadı.</p>
            </div>
        );
    }

    return (
        <div className="w-full bg-white dark:bg-slate-800 rounded-3xl border border-gray-100 dark:border-slate-700 overflow-hidden">
            <div className="overflow-x-auto no-scrollbar">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 dark:bg-slate-700/50 border-b border-gray-100 dark:border-slate-700">
                            <th className="px-4 py-4 text-[10px] font-black text-gray-400 uppercase tracking-tighter w-12 text-center">#</th>
                            <th className="px-4 py-4 text-[10px] font-black text-gray-400 uppercase tracking-tighter">Takım</th>
                            <th className="px-3 py-4 text-[10px] font-black text-gray-400 uppercase tracking-tighter text-center">OM</th>
                            <th className="px-3 py-4 text-[10px] font-black text-gray-400 uppercase tracking-tighter text-center">G</th>
                            <th className="px-3 py-4 text-[10px] font-black text-gray-400 uppercase tracking-tighter text-center">B</th>
                            <th className="px-3 py-4 text-[10px] font-black text-gray-400 uppercase tracking-tighter text-center">M</th>
                            <th className="px-3 py-4 text-[10px] font-black text-gray-400 uppercase tracking-tighter text-center">AV</th>
                            <th className="px-4 py-4 text-[10px] font-black text-red-500 uppercase tracking-tighter text-center">P</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 dark:divide-slate-700/50 text-[11px]">
                        {standings.map((entry) => (
                            <tr
                                key={entry.team.id}
                                className="group hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                            >
                                <td className="px-4 py-4 text-center">
                                    <span className={`inline-flex items-center justify-center w-6 h-6 rounded-lg font-black ${entry.stats.rank <= 4
                                        ? 'bg-red-50 text-red-600 dark:bg-red-500/10'
                                        : 'text-gray-400 dark:text-gray-500'
                                        }`}>
                                        {entry.stats.rank}
                                    </span>
                                </td>
                                <td className="px-4 py-4">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={entry.team.logo}
                                            alt=""
                                            className="w-6 h-6 object-contain"
                                            onError={(e) => (e.currentTarget.style.display = 'none')}
                                        />
                                        <span className="font-black text-slate-900 dark:text-white uppercase tracking-tighter truncate max-w-[120px] sm:max-w-none">
                                            {entry.team.displayName}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-3 py-4 text-center font-bold text-gray-600 dark:text-gray-400">{entry.stats.gp}</td>
                                <td className="px-3 py-4 text-center font-bold text-gray-600 dark:text-gray-400">{entry.stats.w}</td>
                                <td className="px-3 py-4 text-center font-bold text-gray-600 dark:text-gray-400">{entry.stats.d}</td>
                                <td className="px-3 py-4 text-center font-bold text-gray-600 dark:text-gray-400">{entry.stats.l}</td>
                                <td className="px-3 py-4 text-center font-bold text-gray-500 dark:text-gray-500">
                                    <span className={entry.stats.gd.startsWith('+') ? 'text-green-600 dark:text-green-400' : entry.stats.gd.startsWith('-') ? 'text-red-600 dark:text-red-400' : ''}>
                                        {entry.stats.gd}
                                    </span>
                                </td>
                                <td className="px-4 py-4 text-center font-black text-slate-900 dark:text-white bg-slate-50/30 dark:bg-slate-700/10 group-hover:bg-red-500 group-hover:text-white transition-all text-sm">
                                    {entry.stats.pts}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Legend */}
            <div className="p-4 bg-slate-50/50 dark:bg-slate-700/20 border-t border-gray-100 dark:border-slate-700 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="text-[9px] font-bold text-gray-500 uppercase tracking-tight">Şampiyonlar Ligi</span>
                </div>
                <div className="flex items-center gap-1.5 text-orange-600 dark:text-orange-400 hover:opacity-70 transition-opacity cursor-pointer ml-auto">
                    <span className="text-[9px] font-black uppercase tracking-widest">Tüm Detaylar</span>
                    <ChevronRight size={10} />
                </div>
            </div>
        </div>
    );
}

import { useState, useEffect } from 'react';
import {
    ChevronRight,
    Timer,
    Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface Match {
    id: string;
    status: string;
    time: string;
    homeTeam: {
        name: string;
        logo: string;
        score: number;
    };
    awayTeam: {
        name: string;
        logo: string;
        score: number;
    };
    league: string;
    leagueId: string;
    venue?: string;
}

const LEAGUES = [
    { id: 'tur.1', name: 'Süper Lig', icon: 'https://a.espncdn.com/i/leaguelogos/soccer/500/18.png' },
    { id: 'eng.1', name: 'Premier League', icon: 'https://a.espncdn.com/i/leaguelogos/soccer/500/23.png' },
    { id: 'uefa.champions', name: 'Şampiyonlar Ligi', icon: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2.png' }
];

import MatchDetails from './MatchDetails';

export default function SportsTicker() {
    const [currentLeagueIndex, setCurrentLeagueIndex] = useState(0);
    const [leagueMatches, setLeagueMatches] = useState<Record<string, Match[]>>({});
    const [loading, setLoading] = useState(true);
    const [selectedMatch, setSelectedMatch] = useState<{ id: string; leagueId: string } | null>(null);

    const fetchAllScores = async () => {
        const results: Record<string, Match[]> = {};
        for (const league of LEAGUES) {
            try {
                const res = await fetch(`https://site.api.espn.com/apis/site/v2/sports/soccer/${league.id}/scoreboard`);
                const data = await res.json();

                if (data.events) {
                    const processedMatches = data.events.slice(0, 5).map((event: any) => ({
                        id: event.id,
                        status: event.status.type.state === 'in' ? 'LIVE' :
                            event.status.type.state === 'post' ? 'FINISHED' : 'UPCOMING',
                        time: event.status.type.state === 'pre'
                            ? new Intl.DateTimeFormat('tr-TR', {
                                hour: '2-digit',
                                minute: '2-digit',
                                timeZone: 'Europe/Istanbul'
                            }).format(new Date(event.date))
                            : event.status.type.shortDetail,
                        league: league.name,
                        leagueId: league.id,
                        homeTeam: {
                            name: event.competitions[0].competitors[0].team.shortDisplayName,
                            logo: event.competitions[0].competitors[0].team.logo,
                            score: parseInt(event.competitions[0].competitors[0].score)
                        },
                        awayTeam: {
                            name: event.competitions[0].competitors[1].team.shortDisplayName,
                            logo: event.competitions[0].competitors[1].team.logo,
                            score: parseInt(event.competitions[0].competitors[1].score)
                        },
                        venue: event.competitions[0].venue?.fullName
                    }));
                    results[league.id] = processedMatches;
                }
            } catch (error) {
                console.error(`ESPN API Error for ${league.id}:`, error);
            }
        }
        setLeagueMatches(results);
        setLoading(false);
    };

    useEffect(() => {
        fetchAllScores();
        const scoreInterval = setInterval(fetchAllScores, 60000);

        const rotationInterval = setInterval(() => {
            setCurrentLeagueIndex((prev) => (prev + 1) % LEAGUES.length);
        }, 5000);

        return () => {
            clearInterval(scoreInterval);
            clearInterval(rotationInterval);
        };
    }, []);

    const activeLeagueId = LEAGUES[currentLeagueIndex].id;
    const currentMatches = leagueMatches[activeLeagueId] || [];

    if (loading && Object.keys(leagueMatches).length === 0) {
        return (
            <div className="w-full bg-slate-50 dark:bg-slate-900/50 py-12 flex justify-center border-b border-gray-100 dark:border-slate-800">
                <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <section className="w-full bg-slate-50 dark:bg-slate-900/50 pt-8 pb-10 border-b border-gray-100 dark:border-slate-800 relative group overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-1 bg-orange-100 dark:bg-orange-500/10 rounded-lg flex items-center justify-center">
                            {LEAGUES[currentLeagueIndex].icon?.startsWith('http') ? (
                                <img src={LEAGUES[currentLeagueIndex].icon} alt="" className="w-8 h-8 object-contain" />
                            ) : (
                                <span className="text-xs">{LEAGUES[currentLeagueIndex].icon || '🏆'}</span>
                            )}
                        </div>
                        <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tighter flex items-center gap-2 transition-all duration-500">
                            {LEAGUES[currentLeagueIndex].name}
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        </h3>
                    </div>

                    <Link
                        to="/spor/mac-merkezi"
                        className="flex items-center gap-1.5 text-[10px] font-black text-orange-600 dark:text-orange-400 uppercase tracking-widest hover:gap-2.5 transition-all"
                    >
                        <span>Daha Fazla</span>
                        <ChevronRight size={12} />
                    </Link>
                </div>

                <div className="relative overflow-hidden">
                    <div
                        key={currentLeagueIndex}
                        className="flex gap-4 overflow-x-auto no-scrollbar pb-2 animate-in fade-in slide-in-from-right-4 duration-700"
                    >
                        {currentMatches.length > 0 ? (
                            currentMatches.map((match) => (
                                <button
                                    key={match.id}
                                    onClick={() => setSelectedMatch({ id: match.id, leagueId: activeLeagueId })}
                                    className="flex-shrink-0 w-[260px] text-left bg-white dark:bg-slate-800 rounded-2xl p-4 border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all group/card overflow-hidden"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-1.5">
                                            {match.status === 'LIVE' ? (
                                                <span className="bg-emerald-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-md animate-pulse">CANLI</span>
                                            ) : (
                                                <span className="text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-tight">
                                                    {match.status} {match.time}
                                                </span>
                                            )}
                                        </div>
                                        <Activity size={10} className="text-slate-300 group-hover/card:text-orange-500 transition-colors" />
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2.5 min-w-0">
                                                <img src={match.homeTeam.logo} alt="" className="w-6 h-6 object-contain" />
                                                <span className="text-xs font-black text-slate-900 dark:text-white truncate uppercase tracking-tighter">
                                                    {match.homeTeam.name}
                                                </span>
                                            </div>
                                            <span className="text-lg font-black text-slate-900 dark:text-white">{match.homeTeam.score}</span>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2.5 min-w-0">
                                                <img src={match.awayTeam.logo} alt="" className="w-6 h-6 object-contain" />
                                                <span className="text-xs font-black text-slate-900 dark:text-white truncate uppercase tracking-tighter">
                                                    {match.awayTeam.name}
                                                </span>
                                            </div>
                                            <span className="text-lg font-black text-slate-900 dark:text-white">{match.awayTeam.score}</span>
                                        </div>
                                    </div>

                                    <div className="mt-3 pt-3 border-t border-gray-50 dark:border-slate-700/50 flex items-center justify-between gap-1.5">
                                        <div className="flex items-center gap-1.5 truncate">
                                            <Timer size={10} className="text-slate-400" />
                                            <span className="text-[9px] font-bold text-gray-400 dark:text-gray-500 truncate uppercase">
                                                {match.venue || 'Stadyum Bilgisi'}
                                            </span>
                                        </div>
                                        <div className="text-[8px] font-black text-orange-500 uppercase tracking-widest opacity-0 group-hover/card:opacity-100 transition-opacity">
                                            DETAYLAR
                                        </div>
                                    </div>
                                </button>
                            ))
                        ) : (
                            <div className="w-full py-8 text-center bg-gray-50/50 dark:bg-slate-800/30 rounded-2xl border border-dashed border-gray-200 dark:border-slate-700">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Maç verisi bulunamadı</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 h-0.5 bg-orange-500/20 w-full overflow-hidden">
                <div
                    className="h-full bg-orange-500 transition-all duration-[5000ms] linear"
                    style={{ width: '100%' }}
                    key={currentLeagueIndex}
                />
            </div>

            {/* Match Details Modal */}
            {selectedMatch && (
                <MatchDetails
                    matchId={selectedMatch.id}
                    leagueId={selectedMatch.leagueId}
                    onClose={() => setSelectedMatch(null)}
                />
            )}
        </section>
    );
}

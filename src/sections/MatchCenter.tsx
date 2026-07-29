import { useState, useEffect } from 'react';
import {
    Trophy,
    Timer,
    Circle,
    ChevronRight,
    Calendar,
    Activity
} from 'lucide-react';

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
    venue?: string;
}

const LEAGUES = [
    { id: 'tur.1', name: 'Süper Lig', icon: 'https://a.espncdn.com/i/leaguelogos/soccer/500/18.png' },
    { id: 'eng.1', name: 'Premier League', icon: 'https://a.espncdn.com/i/leaguelogos/soccer/500/23.png' },
    { id: 'uefa.champions', name: 'Şampiyonlar Ligi', icon: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2.png' }
];

export default function MatchCenter() {
    const [activeLeague, setActiveLeague] = useState('tur.1');
    const [view, setView] = useState<'scores' | 'standings'>('scores');
    const [matches, setMatches] = useState<Match[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedMatch, setSelectedMatch] = useState<{ id: string; leagueId: string } | null>(null);

    const fetchScores = async (leagueId: string) => {
        // Only fetch scores if we are in scores view
        if (view !== 'scores') return;
        setLoading(true);
        try {
            const res = await fetch(`https://site.api.espn.com/apis/site/v2/sports/soccer/${leagueId}/scoreboard`);
            const data = await res.json();

            const processedMatches = data.events.map((event: any) => ({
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
                league: data.leagues[0].name,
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

            setMatches(processedMatches);
        } catch (error) {
            console.error('ESPN API Error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (view === 'scores') {
            fetchScores(activeLeague);
            const interval = setInterval(() => fetchScores(activeLeague), 60000);
            return () => clearInterval(interval);
        }
    }, [activeLeague, view]);

    return (
        <section className="w-full bg-slate-100 dark:bg-slate-900/50 rounded-[2rem] border border-gray-100 dark:border-slate-800 p-6 lg:p-8 mb-12 overflow-hidden relative">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-red-500 rounded-2xl shadow-lg shadow-red-500/20 text-white">
                        <Trophy size={24} />
                    </div>
                    <div>
                        <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-none">Canlı Skor & Maç Merkezi</h2>
                        <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400 tracking-widest uppercase mt-1 flex items-center gap-1.5">
                            <Circle size={8} className="fill-red-500 text-red-500 animate-pulse" />
                            Anlık Puan Durumu ve Canlı Veriler
                        </p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                    {/* View Toggle */}
                    <div className="flex items-center gap-1 bg-white/50 dark:bg-slate-800/50 p-1 rounded-xl border border-gray-100 dark:border-slate-700/50">
                        <button
                            onClick={() => setView('scores')}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-tight transition-all ${view === 'scores'
                                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                                : 'text-gray-500 hover:text-slate-900 dark:hover:text-white'
                                }`}
                        >
                            Skorlar
                        </button>
                        <button
                            onClick={() => setView('standings')}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-tight transition-all ${view === 'standings'
                                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                                : 'text-gray-500 hover:text-slate-900 dark:hover:text-white'
                                }`}
                        >
                            Puan Durumu
                        </button>
                    </div>

                    {/* League Selector */}
                    <div className="flex items-center gap-1 bg-white/50 dark:bg-slate-800/50 p-1 rounded-xl border border-gray-100 dark:border-slate-700/50">
                        {LEAGUES.map((league) => (
                            <button
                                key={league.id}
                                onClick={() => setActiveLeague(league.id)}
                                title={league.name}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-tight transition-all duration-300 ${activeLeague === league.id
                                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                                    : 'text-gray-500 hover:text-slate-900 dark:hover:text-white'
                                    }`}
                            >
                                <span>
                                    {league.icon.startsWith('http') ? (
                                        <img src={league.icon} alt="" className="w-10 h-10 object-contain" />
                                    ) : (
                                        league.icon
                                    )}
                                </span>
                                <span className="hidden lg:inline">{league.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>


            {/* Main Content Area */}
            <div className="relative">
                {view === 'scores' ? (
                    loading ? (
                        <div className="flex items-center justify-center py-20">
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
                                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest animate-pulse">Skorlar Güncelleniyor...</p>
                            </div>
                        </div>
                    ) : matches.length > 0 ? (
                        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-2 px-2">
                            {matches.map((match) => (
                                <button
                                    key={match.id}
                                    onClick={() => setSelectedMatch({ id: match.id, leagueId: activeLeague })}
                                    className="flex-shrink-0 w-[280px] text-left bg-white dark:bg-slate-800 rounded-3xl border border-gray-100 dark:border-slate-700 group hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none transition-all duration-500 overflow-hidden"
                                >
                                    {/* Match Meta */}
                                    <div className="p-4 border-b border-gray-50 dark:border-slate-700/50 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            {match.status === 'LIVE' ? (
                                                <span className="bg-red-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-md animate-pulse">CANLI</span>
                                            ) : (
                                                <span className="text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase">{match.status}</span>
                                            )}
                                            <span className="text-[10px] font-bold text-slate-900 dark:text-white">{match.time}</span>
                                        </div>
                                        <div className="p-1 bg-slate-50 dark:bg-slate-700 rounded-lg group-hover:bg-orange-500 group-hover:text-white transition-colors">
                                            <Activity size={10} className="text-current" />
                                        </div>
                                    </div>

                                    {/* Teams & Scores */}
                                    <div className="p-5 space-y-4">
                                        <div className="flex items-center justify-between gap-4">
                                            <div className="flex items-center gap-3 flex-1 min-w-0">
                                                <img src={match.homeTeam.logo} alt="" className="w-8 h-8 object-contain" />
                                                <span className="text-sm font-black text-slate-900 dark:text-white truncate uppercase tracking-tighter">{match.homeTeam.name}</span>
                                            </div>
                                            <span className={`text-2xl font-black ${match.status === 'LIVE' ? 'text-red-500' : 'text-slate-900 dark:text-white'}`}>
                                                {match.homeTeam.score}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between gap-4">
                                            <div className="flex items-center gap-3 flex-1 min-w-0">
                                                <img src={match.awayTeam.logo} alt="" className="w-8 h-8 object-contain" />
                                                <span className="text-sm font-black text-slate-900 dark:text-white truncate uppercase tracking-tighter">{match.awayTeam.name}</span>
                                            </div>
                                            <span className={`text-2xl font-black ${match.status === 'LIVE' ? 'text-red-500' : 'text-slate-900 dark:text-white'}`}>
                                                {match.awayTeam.score}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Bottom Info */}
                                    <div className="px-5 py-3 bg-slate-50/50 dark:bg-slate-700/20 text-[9px] font-bold text-gray-400 dark:text-gray-500 flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-1.5 truncate">
                                            <Timer size={10} />
                                            <span className="truncate">{match.venue || 'Stadyum Bilgisi'}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-orange-600 dark:text-orange-400 font-black uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                            Detaylar <ChevronRight size={10} />
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="flex items-center justify-center py-20 bg-white/30 dark:bg-slate-800/20 rounded-3xl border border-dashed border-gray-200 dark:border-slate-700">
                            <div className="text-center">
                                <Calendar size={40} className="mx-auto text-gray-300 mb-4" />
                                <p className="text-sm font-bold text-gray-500 dark:text-gray-400">Şu an oynanan maç bulunmuyor.</p>
                                <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Lütfen daha sonra tekrar kontrol edin.</p>
                            </div>
                        </div>
                    )
                ) : (
                    <LeagueStandings leagueId={activeLeague} />
                )}

                {/* Scroll Indicators */}
                {view === 'scores' && !loading && matches.length > 3 && (
                    <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 items-center justify-center w-10 h-10 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-full shadow-xl opacity-100 transition-opacity">
                        <ChevronRight size={20} className="text-slate-900 dark:text-white" />
                    </div>
                )}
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

import MatchDetails from './MatchDetails';
import LeagueStandings from './LeagueStandings';

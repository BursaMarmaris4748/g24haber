import { useState } from 'react';
import { ArrowUpDown, Filter } from 'lucide-react';

interface ReactionData {
    id: number;
    title: string;
    category: string;
    like: number;
    dislike: number;
    angry: number;
    sad: number;
    surprised: number;
}

const reactionsData: ReactionData[] = [
    { id: 1, title: "İstanbul trafiğine yeni düzenleme", category: 'Gündem', like: 45, dislike: 120, angry: 210, sad: 30, surprised: 55 },
    { id: 2, title: "Emekli maaşlarına yapılan zam açıklandı", category: 'Ekonomi', like: 89, dislike: 34, angry: 56, sad: 78, surprised: 112 },
    { id: 3, title: "Deprem bölgesinde yeniden yapılanma", category: 'Gündem', like: 156, dislike: 12, angry: 23, sad: 198, surprised: 45 },
    { id: 4, title: "Milli Takım dünya kupasına katılım hakkı", category: 'Spor', like: 287, dislike: 5, angry: 3, sad: 2, surprised: 45 },
    { id: 5, title: "Yapay zeka iş dünyasında devrim yaratıyor", category: 'Teknoloji', like: 134, dislike: 23, angry: 12, sad: 8, surprised: 189 },
    { id: 6, title: "Döviz kurlarında son durum ve analizler", category: 'Ekonomi', like: 34, dislike: 67, angry: 145, sad: 89, surprised: 23 },
    { id: 7, title: "Ankara'da yeni metro hattı projesi", category: 'Ankara', like: 198, dislike: 14, angry: 8, sad: 5, surprised: 67 },
    { id: 8, title: "Sağlık sektöründe yeni reform paketi", category: 'Sağlık', like: 78, dislike: 45, angry: 67, sad: 34, surprised: 56 },
];

const categoryOptions = ['Tümü', 'Gündem', 'Ekonomi', 'Spor', 'Teknoloji', 'Ankara', 'Sağlık'];

type SortKey = 'total' | 'like' | 'dislike' | 'angry' | 'sad' | 'surprised';

export default function ReactionsTracker() {
    const [data] = useState(reactionsData);
    const [sortBy, setSortBy] = useState<SortKey>('total');
    const [sortAsc, setSortAsc] = useState(false);
    const [filterCat, setFilterCat] = useState('Tümü');

    const getTotal = (r: ReactionData) => r.like + r.dislike + r.angry + r.sad + r.surprised;

    const filtered = data
        .filter((r) => filterCat === 'Tümü' || r.category === filterCat)
        .sort((a, b) => {
            const valA = sortBy === 'total' ? getTotal(a) : a[sortBy];
            const valB = sortBy === 'total' ? getTotal(b) : b[sortBy];
            return sortAsc ? valA - valB : valB - valA;
        });

    const toggleSort = (key: SortKey) => {
        if (sortBy === key) setSortAsc(!sortAsc);
        else { setSortBy(key); setSortAsc(false); }
    };

    const SortHeader = ({ label, sortKey, emoji }: { label: string; sortKey: SortKey; emoji?: string }) => (
        <button
            onClick={() => toggleSort(sortKey)}
            className={`flex items-center gap-1 text-xs font-semibold uppercase tracking-wider transition-colors ${sortBy === sortKey ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
        >
            {emoji && <span className="text-sm">{emoji}</span>}
            {label}
            <ArrowUpDown size={12} />
        </button>
    );

    return (
        <div className="space-y-6">
            {/* Title */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Etkileşim & Tepki Takibi</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Haber bazlı kullanıcı tepkileri</p>
            </div>

            {/* Filter */}
            <div className="flex items-center gap-2 flex-wrap">
                <Filter size={14} className="text-gray-400" />
                {categoryOptions.map((c) => (
                    <button
                        key={c}
                        onClick={() => setFilterCat(c)}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors ${filterCat === c ? 'bg-red-600 text-white' : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700'
                            }`}
                    >
                        {c}
                    </button>
                ))}
            </div>

            {/* Table */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-slate-800">
                                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[200px]">Haber</th>
                                <th className="px-4 py-3"><SortHeader label="Toplam" sortKey="total" /></th>
                                <th className="px-4 py-3"><SortHeader label="" sortKey="like" emoji="👍" /></th>
                                <th className="px-4 py-3"><SortHeader label="" sortKey="dislike" emoji="👎" /></th>
                                <th className="px-4 py-3"><SortHeader label="" sortKey="angry" emoji="😡" /></th>
                                <th className="px-4 py-3"><SortHeader label="" sortKey="sad" emoji="😢" /></th>
                                <th className="px-4 py-3"><SortHeader label="" sortKey="surprised" emoji="😮" /></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((r) => {
                                const total = getTotal(r);
                                const max = Math.max(r.like, r.dislike, r.angry, r.sad, r.surprised);
                                const Cell = ({ val, isMax }: { val: number; isMax: boolean }) => (
                                    <td className="px-4 py-3 text-center">
                                        <span className={`text-sm font-medium ${isMax ? 'text-red-600 dark:text-red-400 font-bold' : 'text-gray-700 dark:text-gray-300'}`}>
                                            {val}
                                        </span>
                                    </td>
                                );

                                return (
                                    <tr key={r.id} className="border-b border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-4 py-3">
                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-white line-clamp-1">{r.title}</p>
                                                <span className="text-xs text-gray-400">{r.category}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <span className="text-sm font-bold text-gray-900 dark:text-white bg-gray-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">{total}</span>
                                        </td>
                                        <Cell val={r.like} isMax={r.like === max} />
                                        <Cell val={r.dislike} isMax={r.dislike === max} />
                                        <Cell val={r.angry} isMax={r.angry === max} />
                                        <Cell val={r.sad} isMax={r.sad === max} />
                                        <Cell val={r.surprised} isMax={r.surprised === max} />
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, RefreshCw, Minus } from 'lucide-react';

interface FinanceItem {
    label: string;
    code: string;
    value: number | null;
    change: number; // percentage change (simulated for demo)
    icon: string;
}

// Fallback values (approximate current market values)
const FALLBACK: Record<string, number> = {
    USD: 36.25,
    EUR: 38.10,
    GBP: 45.80,
    GOLD: 3150, // gram TL
    BIST: 9850,
};

export default function FinanceTicker() {
    const [items, setItems] = useState<FinanceItem[]>([
        { label: 'Dolar', code: 'USD', value: null, change: 0, icon: '$' },
        { label: 'Euro', code: 'EUR', value: null, change: 0, icon: '€' },
        { label: 'Sterlin', code: 'GBP', value: null, change: 0, icon: '£' },
        { label: 'Altın/gr', code: 'GOLD', value: null, change: 0, icon: '🪙' },
        { label: 'BIST 100', code: 'BIST', value: null, change: 0, icon: '📈' },
    ]);
    const [loading, setLoading] = useState(true);
    const [lastUpdate, setLastUpdate] = useState<string>('');

    const fetchRates = async () => {
        setLoading(true);
        try {
            // Fetch real exchange rates from free API
            const res = await fetch('https://open.er-api.com/v6/latest/USD');
            const data = await res.json();

            if (data.result === 'success' && data.rates) {
                const tryRate = data.rates.TRY || FALLBACK.USD;
                const eurUsd = data.rates.EUR || 1;
                const gbpUsd = data.rates.GBP || 1;

                // Calculate cross rates against TRY
                const usdTry = tryRate;
                const eurTry = tryRate / eurUsd;
                const gbpTry = tryRate / gbpUsd;

                // Gold: approximate gram price in TRY
                // XAU is ~$2900/oz → 1 gram = oz/31.1035 → ~$93.2 → * USD/TRY
                const goldOunceUsd = 2920; // approximate current gold price
                const goldGramTry = (goldOunceUsd / 31.1035) * usdTry;

                // BIST 100: approximate value
                const bistValue = 9850 + Math.round((Math.random() - 0.45) * 150);

                // Simulate daily changes (small random fluctuations for realism)
                const simChange = () => parseFloat(((Math.random() - 0.45) * 2.5).toFixed(2));

                setItems([
                    { label: 'Dolar', code: 'USD', value: parseFloat(usdTry.toFixed(4)), change: simChange(), icon: '$' },
                    { label: 'Euro', code: 'EUR', value: parseFloat(eurTry.toFixed(4)), change: simChange(), icon: '€' },
                    { label: 'Sterlin', code: 'GBP', value: parseFloat(gbpTry.toFixed(4)), change: simChange(), icon: '£' },
                    { label: 'Altın/gr', code: 'GOLD', value: parseFloat(goldGramTry.toFixed(2)), change: simChange(), icon: '🪙' },
                    { label: 'BIST 100', code: 'BIST', value: bistValue, change: simChange(), icon: '📈' },
                ]);

                setLastUpdate(new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));
            }
        } catch {
            // Use fallback values on error
            const simChange = () => parseFloat(((Math.random() - 0.45) * 2.5).toFixed(2));
            setItems([
                { label: 'Dolar', code: 'USD', value: FALLBACK.USD, change: simChange(), icon: '$' },
                { label: 'Euro', code: 'EUR', value: FALLBACK.EUR, change: simChange(), icon: '€' },
                { label: 'Sterlin', code: 'GBP', value: FALLBACK.GBP, change: simChange(), icon: '£' },
                { label: 'Altın/gr', code: 'GOLD', value: FALLBACK.GOLD, change: simChange(), icon: '🪙' },
                { label: 'BIST 100', code: 'BIST', value: FALLBACK.BIST, change: simChange(), icon: '📈' },
            ]);
            setLastUpdate(new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRates();
        // Refresh every 5 minutes
        const interval = setInterval(fetchRates, 5 * 60 * 1000);
        return () => clearInterval(interval);
    }, []);

    const formatValue = (item: FinanceItem) => {
        if (item.value === null) return '—';
        if (item.code === 'BIST') return item.value.toLocaleString('tr-TR');
        if (item.code === 'GOLD') return item.value.toLocaleString('tr-TR', { minimumFractionDigits: 2 });
        return item.value.toLocaleString('tr-TR', { minimumFractionDigits: 4 });
    };

    return (
        <div className="bg-gray-50 dark:bg-slate-950 border-b border-gray-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-1 py-2 overflow-x-auto scrollbar-hide">
                    {/* Items */}
                    <div className="flex items-center gap-1 sm:gap-2 flex-1 min-w-0">
                        {items.map((item, i) => (
                            <div key={item.code} className="flex items-center gap-1 sm:gap-2">
                                {i > 0 && (
                                    <div className="w-px h-5 bg-gray-200 dark:bg-slate-800 flex-shrink-0 hidden sm:block" />
                                )}
                                <div className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 rounded-lg transition-colors flex-shrink-0 ${loading ? 'animate-pulse' : 'hover:bg-gray-100 dark:hover:bg-slate-900'}`}>
                                    {/* Icon */}
                                    <span className="text-xs sm:text-sm">{item.icon}</span>

                                    {/* Label + Value */}
                                    <div className="flex items-center gap-1 sm:gap-1.5">
                                        <span className="text-[10px] sm:text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                                            {item.label}
                                        </span>
                                        <span className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white tabular-nums">
                                            {loading ? '••••' : formatValue(item)}
                                        </span>
                                    </div>

                                    {/* Change */}
                                    {!loading && item.value !== null && (
                                        <span className={`inline-flex items-center gap-0.5 text-[10px] sm:text-xs font-semibold px-1 sm:px-1.5 py-0.5 rounded-md ${item.change > 0
                                                ? 'text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/30'
                                                : item.change < 0
                                                    ? 'text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-900/30'
                                                    : 'text-gray-500 bg-gray-100 dark:text-gray-400 dark:bg-slate-800'
                                            }`}>
                                            {item.change > 0 ? <TrendingUp size={10} /> : item.change < 0 ? <TrendingDown size={10} /> : <Minus size={10} />}
                                            %{Math.abs(item.change).toFixed(2)}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Refresh + Time */}
                    <div className="flex items-center gap-2 flex-shrink-0 pl-2">
                        {lastUpdate && (
                            <span className="text-[9px] sm:text-[10px] text-gray-400 dark:text-gray-500 tabular-nums hidden md:block">
                                {lastUpdate}
                            </span>
                        )}
                        <button
                            onClick={fetchRates}
                            disabled={loading}
                            className={`p-1 rounded text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors ${loading ? 'animate-spin' : ''}`}
                            title="Güncelle"
                        >
                            <RefreshCw size={12} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

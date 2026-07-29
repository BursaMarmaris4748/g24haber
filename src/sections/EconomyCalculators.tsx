import { useState, useEffect } from 'react';
import {
    Calculator,
    Coins,
    Wallet,
    Percent,
    ChevronRight,
    ArrowRightLeft,
    GanttChartSquare
} from 'lucide-react';

type ToolType = 'currency' | 'loan' | 'interest' | 'gold';

export default function EconomyCalculators() {
    const [activeTab, setActiveTab] = useState<ToolType>('currency');

    // Currency State
    const [amount, setAmount] = useState<number>(1000);
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [exchangeRates, setExchangeRates] = useState({ USD: 31.42, EUR: 34.15, GOLD: 2450 });
    const [isLoading, setIsLoading] = useState(true);
    const [lastUpdated, setLastUpdated] = useState<string>('');

    useEffect(() => {
        const fetchRates = async () => {
            setIsLoading(true);
            try {
                // Fetch Currency Rates (USD & EUR)
                const currencyRes = await fetch('https://api.frankfurter.app/latest?from=TRY&to=USD,EUR');
                const currencyData = await currencyRes.json();

                // Fetch Gold Price (PAX Gold is pegged to 1oz Gold)
                const goldRes = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=pax-gold&vs_currencies=try');
                const goldData = await goldRes.json();

                if (currencyData.rates && goldData['pax-gold']) {
                    const usdPrice = 1 / currencyData.rates.USD;
                    const eurPrice = 1 / currencyData.rates.EUR;
                    const goldPriceOz = goldData['pax-gold'].try;
                    const goldPriceGram = goldPriceOz / 31.1035; // 1oz = 31.1035g

                    setExchangeRates({
                        USD: Number(usdPrice.toFixed(4)),
                        EUR: Number(eurPrice.toFixed(4)),
                        GOLD: Number(goldPriceGram.toFixed(2))
                    });
                    setLastUpdated(new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));
                }
            } catch (error) {
                console.error('Finance API Error:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchRates();
        const interval = setInterval(fetchRates, 60000); // Update every minute
        return () => clearInterval(interval);
    }, []);

    // Loan State
    const [loanAmount, setLoanAmount] = useState<number>(100000);
    const [loanInterest, setLoanInterest] = useState<number>(3.5);
    const [loanTerm, setLoanTerm] = useState<number>(12);

    // Interest State
    const [depositAmount, setDepositAmount] = useState<number>(50000);
    const [depositInterest, setDepositInterest] = useState<number>(45);
    const [depositTerm, setDepositTerm] = useState<number>(32);

    // Gold State
    const [goldBuyPrice, setGoldBuyPrice] = useState<number>(2200);
    const [goldQuantity, setGoldQuantity] = useState<number>(10);

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(val);
    };

    const renderCurrencyConverter = () => {
        const result = fromCurrency === 'USD' ? amount * exchangeRates.USD :
            fromCurrency === 'EUR' ? amount * exchangeRates.EUR :
                fromCurrency === 'GOLD' ? amount * exchangeRates.GOLD : amount;

        return (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Miktar</label>
                        <div className="relative">
                            <input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(Number(e.target.value))}
                                className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl px-4 py-3 text-lg font-black text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all uppercase"
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">{fromCurrency}</div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Döviz Çifti</label>
                        <div className="flex items-center gap-2">
                            <select
                                value={fromCurrency}
                                onChange={(e) => setFromCurrency(e.target.value)}
                                className="flex-1 bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl px-4 py-3 font-bold text-slate-900 dark:text-white outline-none"
                            >
                                <option value="USD">USD - Dolar ({exchangeRates.USD} TL)</option>
                                <option value="EUR">EUR - Euro ({exchangeRates.EUR} TL)</option>
                                <option value="GOLD">XAU - Altın (Gr) ({Math.round(exchangeRates.GOLD)} TL)</option>
                            </select>
                            <ArrowRightLeft className="text-emerald-500" size={20} />
                            <div className="flex-1 bg-gray-100 dark:bg-slate-800 border border-transparent rounded-xl px-4 py-3 font-bold text-slate-500 dark:text-gray-400">
                                TRY - Türk Lirası
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6 text-center relative overflow-hidden">
                    {isLoading && (
                        <div className="absolute top-2 right-2">
                            <div className="w-3 h-3 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                        </div>
                    )}
                    <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-[0.2em] mb-2">Hesaplanan Tutar</div>
                    <div className="text-4xl font-black text-emerald-600 dark:text-emerald-400 tracking-tighter">
                        {formatCurrency(result)}
                    </div>
                    {lastUpdated && (
                        <div className="text-[10px] font-bold text-emerald-500/50 uppercase mt-2">
                            Son Güncelleme: {lastUpdated}
                        </div>
                    )}
                </div>
            </div>
        );
    };

    const renderLoanCalculator = () => {
        const monthlyRate = (loanInterest / 100) / 12;
        const monthlyPayment = (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -loanTerm));
        const totalPayment = monthlyPayment * loanTerm;

        return (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Kredi Tutarı</label>
                        <input
                            type="number"
                            value={loanAmount}
                            onChange={(e) => setLoanAmount(Number(e.target.value))}
                            className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl px-4 py-3 font-black text-slate-900 dark:text-white outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Faiz Oranı (%)</label>
                        <input
                            type="number"
                            step="0.01"
                            value={loanInterest}
                            onChange={(e) => setLoanInterest(Number(e.target.value))}
                            className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl px-4 py-3 font-black text-slate-900 dark:text-white outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Vade (Ay)</label>
                        <input
                            type="number"
                            value={loanTerm}
                            onChange={(e) => setLoanTerm(Number(e.target.value))}
                            className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl px-4 py-3 font-black text-slate-900 dark:text-white outline-none"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-100 dark:bg-slate-800/50 rounded-2xl p-5 border border-transparent dark:border-slate-800">
                        <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Aylık Taksit</div>
                        <div className="text-2xl font-black text-slate-900 dark:text-white">{formatCurrency(monthlyPayment)}</div>
                    </div>
                    <div className="bg-slate-900 dark:bg-emerald-600 rounded-2xl p-5 text-white">
                        <div className="text-[10px] font-bold opacity-70 uppercase mb-1">Toplam Geri Ödeme</div>
                        <div className="text-2xl font-black">{formatCurrency(totalPayment)}</div>
                    </div>
                </div>
            </div>
        );
    };

    const renderInterestCalculator = () => {
        const netInterest = (depositAmount * (depositInterest / 100) * depositTerm) / 365;
        const tax = netInterest * 0.05; // 5% withholding tax example
        const finalBalance = depositAmount + (netInterest - tax);

        return (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Anapara</label>
                        <input
                            type="number"
                            value={depositAmount}
                            onChange={(e) => setDepositAmount(Number(e.target.value))}
                            className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl px-4 py-3 font-black text-slate-900 dark:text-white outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Yıllık Faiz (%)</label>
                        <input
                            type="number"
                            value={depositInterest}
                            onChange={(e) => setDepositInterest(Number(e.target.value))}
                            className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl px-4 py-3 font-black text-slate-900 dark:text-white outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Vade (Gün)</label>
                        <input
                            type="number"
                            value={depositTerm}
                            onChange={(e) => setDepositTerm(Number(e.target.value))}
                            className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl px-4 py-3 font-black text-slate-900 dark:text-white outline-none"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5">
                        <div className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase mb-1">Net Faiz Kazancı</div>
                        <div className="text-2xl font-black text-blue-600 dark:text-blue-400">{formatCurrency(netInterest - tax)}</div>
                    </div>
                    <div className="bg-emerald-500 rounded-2xl p-5 text-white">
                        <div className="text-[10px] font-bold opacity-70 uppercase mb-1">Vade Sonu Toplam</div>
                        <div className="text-2xl font-black">{formatCurrency(finalBalance)}</div>
                    </div>
                </div>
            </div>
        );
    };

    const renderGoldCalculator = () => {
        const currentGoldValue = goldQuantity * exchangeRates.GOLD;
        const totalCost = goldQuantity * goldBuyPrice;
        const profit = currentGoldValue - totalCost;
        const profitPercent = (profit / totalCost) * 100;

        return (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Alış Fiyatı (Gr/TL)</label>
                        <input
                            type="number"
                            value={goldBuyPrice}
                            onChange={(e) => setGoldBuyPrice(Number(e.target.value))}
                            className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl px-4 py-3 font-black text-slate-900 dark:text-white outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Miktar (Gram)</label>
                        <input
                            type="number"
                            value={goldQuantity}
                            onChange={(e) => setGoldQuantity(Number(e.target.value))}
                            className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl px-4 py-3 font-black text-slate-900 dark:text-white outline-none"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-slate-100 dark:bg-slate-800/50 rounded-2xl p-5 border border-transparent dark:border-slate-800">
                        <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Güncel Değer</div>
                        <div className="text-xl font-black text-slate-900 dark:text-white">{formatCurrency(currentGoldValue)}</div>
                    </div>
                    <div className={`rounded-2xl p-5 border ${profit >= 0 ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-red-500/10 border-red-500/20'}`}>
                        <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Toplam Kar/Zarar</div>
                        <div className={`text-xl font-black ${profit >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                            {profit >= 0 ? '+' : ''}{formatCurrency(profit)}
                        </div>
                    </div>
                    <div className={`rounded-2xl p-5 border ${profit >= 0 ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}>
                        <div className="text-[10px] font-bold opacity-70 uppercase mb-1">Yüzde Getiri</div>
                        <div className="text-xl font-black">%{profitPercent.toFixed(2)}</div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
            <div className="bg-white dark:bg-slate-800/50 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12">

                    {/* Sidebar Tabs */}
                    <div className="lg:col-span-4 bg-slate-50 dark:bg-slate-900/50 p-6 lg:p-10 border-b lg:border-b-0 lg:border-r border-gray-100 dark:border-slate-800">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-2.5 bg-emerald-500 rounded-2xl shadow-lg shadow-emerald-500/20 text-white">
                                <Calculator size={24} />
                            </div>
                            <div>
                                <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tighter uppercase">Ekonomi Araçları</h2>
                                <p className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-widest uppercase">Finansal Rehberiniz</p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            {[
                                { id: 'currency', name: 'Döviz Çevirici', icon: ArrowRightLeft },
                                { id: 'loan', name: 'Kredi Hesaplama', icon: Wallet },
                                { id: 'interest', name: 'Mevduat Getirisi', icon: Percent },
                                { id: 'gold', name: 'Altın Kar Takibi', icon: Coins }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as ToolType)}
                                    className={`flex items-center justify-between p-4 rounded-2xl transition-all duration-300 group ${activeTab === tab.id
                                        ? 'bg-white dark:bg-slate-800 shadow-md text-slate-900 dark:text-white'
                                        : 'text-gray-500 hover:bg-white/50 dark:hover:bg-slate-800/30'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <tab.icon size={18} className={activeTab === tab.id ? 'text-emerald-500' : 'text-gray-400 group-hover:text-emerald-500'} />
                                        <span className="font-black uppercase tracking-tighter text-sm">{tab.name}</span>
                                    </div>
                                    <ChevronRight size={16} className={`transition-transform duration-300 ${activeTab === tab.id ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`} />
                                </button>
                            ))}
                        </div>

                        <div className="mt-12 p-5 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl text-white relative overflow-hidden hidden lg:block">
                            <div className="relative z-10">
                                <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-1">G24 Farkı</div>
                                <p className="text-xs font-medium leading-relaxed opacity-80">G24 Ekonomi ile sadece haberi okumayın, yatırımlarınızı da yönetin.</p>
                            </div>
                            <GanttChartSquare className="absolute -right-4 -bottom-4 opacity-10 rotate-12" size={80} />
                        </div>
                    </div>

                    {/* Tool Content */}
                    <div className="lg:col-span-8 p-6 lg:p-10 bg-white dark:bg-transparent">
                        <div className="mb-8">
                            <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-none mb-2">
                                {activeTab === 'currency' && 'Döviz ve Kur Çevirici'}
                                {activeTab === 'loan' && 'Konut & İhtiyaç Kredisi'}
                                {activeTab === 'interest' && 'Mevduat Faiz Hesapla'}
                                {activeTab === 'gold' && 'Altın Yatırım Kar Analizi'}
                            </h3>
                            <div className="h-1 w-12 bg-emerald-500 rounded-full" />
                        </div>

                        {activeTab === 'currency' && renderCurrencyConverter()}
                        {activeTab === 'loan' && renderLoanCalculator()}
                        {activeTab === 'interest' && renderInterestCalculator()}
                        {activeTab === 'gold' && renderGoldCalculator()}

                        <p className="mt-8 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.1em] text-center border-t border-gray-100 dark:border-slate-800 pt-6">
                            * Veriler bilgilendirme amaçlıdır. Bankanızın güncel oranları farklılık gösterebilir.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}

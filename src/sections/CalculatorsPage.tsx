import { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import FinanceTicker from './FinanceTicker';
import EconomyCalculators from './EconomyCalculators';
import { ChevronRight, Calculator, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CalculatorsPage() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem('g24-theme');
        if (savedTheme === 'dark') {
            setIsDark(true);
            document.documentElement.classList.add('dark');
        }
    }, []);

    const toggleDark = () => {
        setIsDark(!isDark);
        if (!isDark) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('g24-theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('g24-theme', 'light');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-slate-950">
            <Header isDark={isDark} toggleDark={toggleDark} />

            {/* Hero Section */}
            <section className="pt-24 pb-12 relative overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-700">
                <div className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}
                />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-white/60 text-[10px] font-bold uppercase tracking-[0.2em]">
                                <Link to="/" className="hover:text-white transition-colors">Ana Sayfa</Link>
                                <ChevronRight size={10} className="text-white/40" />
                                <Link to="/kategori/ekonomi" className="hover:text-white transition-colors">Ekonomi</Link>
                                <ChevronRight size={10} className="text-white/40" />
                                <span className="text-white/90">Hesaplama Araçları</span>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                                    <Calculator size={32} className="text-white" />
                                </div>
                                <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-none">
                                    Hesaplama Araçları
                                </h1>
                            </div>
                            <p className="text-white/70 text-sm md:text-base max-w-2xl font-medium leading-relaxed">
                                Yatırımlarınızı planlayın, kredilerinizi hesaplayın ve piyasayı G24 farkıyla takip edin.
                            </p>
                        </div>

                        <Link
                            to="/kategori/ekonomi"
                            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-5 py-2.5 rounded-xl border border-white/10 transition-all font-bold text-sm"
                        >
                            <ArrowLeft size={16} />
                            Ekonomi Haberlerine Dön
                        </Link>
                    </div>
                </div>
            </section>

            <div className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800">
                <FinanceTicker />
            </div>

            <main className="py-12">
                <EconomyCalculators />
            </main>

            <Footer />
        </div>
    );
}

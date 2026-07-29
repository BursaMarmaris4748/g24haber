import { Tv, PlayCircle, Radio } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

export default function TvPage({ isDark, toggleDark }: { isDark: boolean; toggleDark: () => void }) {
    return (
        <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300 flex flex-col">
            <Header isDark={isDark} toggleDark={toggleDark} />

            <main className="flex-1 flex items-center justify-center py-20 relative overflow-hidden">
                {/* Background Effects */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.1)_0%,transparent_60%)] dark:bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.15)_0%,transparent_60%)]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full lg:w-[800px] h-[400px] bg-red-600/20 blur-[120px] rounded-full pointer-events-none" />

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 w-full">
                    {/* Main Content Box */}
                    <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl border border-white/20 dark:border-slate-700/50 rounded-3xl p-8 lg:p-16 shadow-2xl relative overflow-hidden group">

                        {/* Animated TV Icon */}
                        <div className="relative w-32 h-32 mx-auto mb-10 flex items-center justify-center">
                            <div className="absolute inset-0 bg-red-100 dark:bg-red-900/30 rounded-full scale-0 group-hover:scale-110 transition-transform duration-700 ease-out" />
                            <div className="absolute inset-4 bg-red-200 dark:bg-red-800/40 rounded-full scale-0 group-hover:scale-100 transition-transform duration-700 delay-100 ease-out" />
                            <div className="relative bg-red-600 text-white w-24 h-24 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:-translate-y-2 transition-all duration-500">
                                <Tv size={48} className="animate-pulse" />
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center animate-bounce shadow-md">
                                    <Radio size={12} />
                                </div>
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 dark:text-white mb-6 uppercase tracking-tight">
                            G24 <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-600">TV</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-light mb-12 max-w-2xl mx-auto leading-relaxed">
                            Türkiye'nin yeni nesil dijital haber televizyonu çok yakında yayında.
                        </p>

                        {/* Coming Soon Badge */}
                        <div className="inline-flex items-center gap-3 px-6 py-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-full font-bold uppercase tracking-widest text-sm border border-red-100 dark:border-red-800/30 shadow-sm">
                            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                            <span>Çok Yakında</span>
                        </div>

                        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto border-t border-slate-200 dark:border-slate-700/50 pt-12">
                            <div className="flex flex-col items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-slate-700/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                                    <PlayCircle size={24} />
                                </div>
                                <span className="font-semibold text-slate-800 dark:text-slate-200">Canlı Yayınlar</span>
                            </div>
                            <div className="flex flex-col items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-slate-700/50 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                                    <Tv size={24} />
                                </div>
                                <span className="font-semibold text-slate-800 dark:text-slate-200">Özel Programlar</span>
                            </div>
                            <div className="flex flex-col items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-slate-700/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                                    <Radio size={24} />
                                </div>
                                <span className="font-semibold text-slate-800 dark:text-slate-200">7/24 Kesintisiz</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

import { useState, useRef } from 'react';
import {
    Plus, Search, Filter, Edit, Trash2, Eye, EyeOff,
    Clock, CheckCircle, XCircle, Calendar, Image, Bold, Italic,
    Heading, Quote, LinkIcon, X, Sparkles, Zap, Loader2, Copy, Check,
} from 'lucide-react';
import { useNews, type AdminNewsEntry } from '@/context/NewsContext';

type NewsStatus = 'yayinda' | 'taslak' | 'pasif';

const categories = ['Gündem', 'Politika', 'Ekonomi', 'Dünya', 'Spor', 'Teknoloji', 'Sağlık', 'Kültür', 'Ankara', 'Yaşam'];
const ekonomiSubCategories = ['Piyasalar', 'Bankacılık', 'Merkez Bankası', 'Kripto', 'Küresel Ekonomi', 'Şirket Haberleri'];

const statusConfig: Record<NewsStatus, { label: string; color: string; icon: typeof CheckCircle }> = {
    yayinda: { label: 'Yayında', color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', icon: CheckCircle },
    taslak: { label: 'Taslak', color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', icon: Clock },
    pasif: { label: 'Pasif', color: 'bg-gray-100 text-gray-600 dark:bg-slate-700 dark:text-gray-400', icon: XCircle },
};

// ══════════════════════════════════════════════════════════
// G24 AI Haber Yazıcı — prompt-based content generator
// ══════════════════════════════════════════════════════════
function generateNewsContent(title: string, summary: string, isSonDakika: boolean): { spot: string; content: string } {
    const today = new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
    const titleLower = title.toLowerCase();

    // Auto-detect category context
    const topicSentences: Record<string, string[]> = {
        siyaset: [
            'Konuya ilişkin siyasi çevrelerden çeşitli değerlendirmeler geldi.',
            'Muhalefet partileri ise konuyla ilgili farklı görüşler dile getirdi.',
            'Gelişme, siyasi gündemin en önemli maddelerinden biri olarak değerlendiriliyor.',
        ],
        ekonomi: [
            'Ekonomi uzmanları, gelişmenin piyasalar üzerindeki etkisini değerlendirdi.',
            'Analistler, kısa vadede olumlu yansımalar beklediklerini ifade etti.',
            'Konu, iş dünyası ve yatırımcılar tarafından yakından takip ediliyor.',
        ],
        spor: [
            'Spor kamuoyunda büyük bir heyecan yaratan gelişme, taraftarları harekete geçirdi.',
            'Teknik direktör, gelişmeyle ilgili basın toplantısında açıklamalarda bulundu.',
            'Spor yorumcuları, durumun sezon sonuna kadar etkili olacağını belirtti.',
        ],
        teknoloji: [
            'Teknoloji sektöründe önemli bir adım olarak değerlendirilen gelişme, uzmanlar tarafından yakından takip ediliyor.',
            'Sektör temsilcileri, yeniliğin Türkiye için büyük bir fırsat olduğunu vurguladı.',
            'Dijital dönüşüm sürecinde bu adımın kritik bir öneme sahip olduğu belirtildi.',
        ],
        genel: [
            'Gelişme, kamuoyunda geniş bir ilgi ve yankı uyandırdı.',
            'Konuyla ilgili yetkililer açıklama yaparak kamuoyunu bilgilendirdi.',
            'Sürecin önümüzdeki günlerde netlik kazanması bekleniyor.',
        ],
    };

    // Detect topic
    let topic = 'genel';
    if (/ekonomi|döviz|borsa|enflasyon|zam|maaş|bütçe|faiz|piyasa/i.test(titleLower)) topic = 'ekonomi';
    else if (/spor|maç|futbol|basketbol|fenerbahçe|galatasaray|beşiktaş|gol|şampiy/i.test(titleLower)) topic = 'spor';
    else if (/teknoloji|yapay zeka|dijital|yazılım|siber|robot|ai|kripto/i.test(titleLower)) topic = 'teknoloji';
    else if (/cumhurbaşkan|bakan|meclis|yasa|parti|seçim|hükümet|siyase|muhalefet/i.test(titleLower)) topic = 'siyaset';

    const topicS = topicSentences[topic];
    const randomSentence = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

    if (isSonDakika) {
        // SON DAKİKA — kısa, net, hızlı
        const spot = summary
            ? summary
            : `${title}. Gelişme az önce kamuoyuyla paylaşıldı.`;

        const content =
            `Son dakika olarak duyurulan gelişmeye göre, ${title.endsWith('.') ? title.toLowerCase() : title.toLowerCase() + '.'} ${today} itibarıyla yapılan açıklamada konuyla ilgili ilk detaylar paylaşıldı.

${summary ? summary + ' ' : ''}Yetkililer, konunun tüm boyutlarıyla değerlendirildiğini ve kamuoyunun en kısa sürede bilgilendirileceğini belirtti.

${randomSentence(topicS)} Gelişmeye ilişkin detaylar netleştikçe G24 Haber olarak haberimizi güncelleyeceğiz.`;

        return { spot, content };
    }

    // NORMAL HABER — 3–5 paragraf
    const spot = summary
        ? summary
        : `${title}. Gelişme, ${today} tarihinde kamuoyuyla paylaşıldı.`;

    const content =
        `${today} tarihinde gündeme gelen gelişmeye göre, ${title.endsWith('.') ? title.toLowerCase() : title.toLowerCase() + '.'} ${summary ? summary + ' ' : ''}Konuyla ilgili yapılan resmi açıklamada gelişmenin detayları kamuoyuyla paylaşıldı.

Yetkililer tarafından yapılan açıklamada, konunun titizlikle ele alındığı ve gerekli adımların atıldığı ifade edildi. Sürecin şeffaf bir şekilde yürütüleceği vurgulanarak vatandaşların bilgilendirilmeye devam edileceği belirtildi.

${randomSentence(topicS)} Uzmanlar, gelişmenin kısa ve orta vadeli etkilerine dikkat çekerek değerlendirmelerini paylaştı.

Konu hakkında çeşitli kesimlerden gelen tepkiler ve değerlendirmeler de dikkat çekiyor. İlgili kurum ve kuruluşlar, sürecin takipçisi olduklarını ve gerekli durumlarda kamuoyunu bilgilendireceklerini açıkladı.

G24 Haber olarak gelişmeleri yakından takip etmeye devam edeceğiz.`;

    return { spot, content };
}

export default function NewsManager() {
    const { adminEntries, addNews, updateNews, deleteNews: ctxDelete, toggleStatus: ctxToggle } = useNews();
    const [filterStatus, setFilterStatus] = useState<'all' | NewsStatus>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    // Form state
    const [form, setForm] = useState({
        title: '', summary: '', category: 'Gündem', content: '',
        image: '', status: 'taslak' as NewsStatus, scheduledDate: '',
        subCategory: '',
    });

    // AI Writer state
    const [isSonDakika, setIsSonDakika] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [aiGenerated, setAiGenerated] = useState(false);
    const [copied, setCopied] = useState(false);
    const contentRef = useRef<HTMLTextAreaElement>(null);

    const filtered = adminEntries.filter((n) => {
        const matchStatus = filterStatus === 'all' || n.status === filterStatus;
        const matchSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchStatus && matchSearch;
    });

    const openNew = () => {
        setForm({ title: '', summary: '', category: 'Gündem', content: '', image: '', status: 'taslak', scheduledDate: '', subCategory: '' });
        setEditingId(null);
        setIsSonDakika(false);
        setAiGenerated(false);
        setShowForm(true);
    };

    const openEdit = (item: AdminNewsEntry) => {
        setForm({
            title: item.title,
            summary: item.summary,
            category: item.category,
            content: item.content,
            image: item.image,
            status: item.status,
            scheduledDate: item.date,
            subCategory: item.subCategory || '',
        });
        setEditingId(item.id);
        setIsSonDakika(false);
        setAiGenerated(false);
        setShowForm(true);
    };

    const saveNews = () => {
        if (!form.title.trim()) return;

        const newsData = {
            title: form.title,
            summary: form.summary,
            category: form.category,
            status: form.status,
            date: form.scheduledDate || new Date().toISOString(),
            image: form.image || 'https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=200&h=120&fit=crop',
            content: form.content,
            subCategory: form.category === 'Ekonomi' ? form.subCategory : '',
        };

        if (editingId) {
            updateNews(editingId, newsData);
        } else {
            addNews(newsData);
        }
        setShowForm(false);
    };

    // ── AI Generate handler ──
    const handleAiGenerate = () => {
        if (!form.title.trim()) return;
        setIsGenerating(true);
        setAiGenerated(false);

        // Simulate AI processing delay with typewriter effect
        setTimeout(() => {
            const result = generateNewsContent(form.title, form.summary, isSonDakika);
            setForm((prev) => ({
                ...prev,
                summary: prev.summary || result.spot,
                content: result.content,
            }));
            setIsGenerating(false);
            setAiGenerated(true);
            // Auto-scroll to content
            setTimeout(() => contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
        }, 1500); // 1.5s simulated delay
    };

    const handleCopyContent = () => {
        navigator.clipboard.writeText(form.content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-6">
            {/* Page Title */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Haber Yönetimi</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{adminEntries.length} haber</p>
                </div>
                <button
                    onClick={openNew}
                    className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-red-700 transition-colors shadow-sm"
                >
                    <Plus size={16} />
                    Yeni Haber
                </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Haber ara..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 text-sm bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Filter size={14} className="text-gray-400" />
                    {(['all', 'yayinda', 'taslak', 'pasif'] as const).map((s) => (
                        <button
                            key={s}
                            onClick={() => setFilterStatus(s)}
                            className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors ${filterStatus === s
                                ? 'bg-red-600 text-white'
                                : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700'
                                }`}
                        >
                            {s === 'all' ? 'Tümü' : statusConfig[s].label}
                        </button>
                    ))}
                </div>
            </div>

            {/* News Table */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-slate-800">
                                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Haber</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">Kategori</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">Durum</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Tarih</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Okuma</th>
                                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">İşlem</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((item) => {
                                const st = statusConfig[item.status];
                                return (
                                    <tr key={item.id} className="border-b border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                <img src={item.image} alt="" className="w-14 h-10 rounded-lg object-cover flex-shrink-0 hidden sm:block" />
                                                <span className="font-medium text-gray-900 dark:text-white line-clamp-1">{item.title}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 hidden md:table-cell">
                                            <div className="flex flex-col">
                                                <span className="text-xs font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded-lg w-fit">{item.category}</span>
                                                {item.subCategory && (
                                                    <span className="text-[10px] text-gray-500 mt-1 ml-1">{item.subCategory}</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 hidden md:table-cell">
                                            <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${st.color}`}>
                                                <st.icon size={12} />
                                                {st.label}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-xs text-gray-500 dark:text-gray-400 hidden lg:table-cell">{item.date}</td>
                                        <td className="px-4 py-3 text-xs font-medium text-gray-700 dark:text-gray-300 hidden lg:table-cell">{item.reads.toLocaleString()}</td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-end gap-1">
                                                <button onClick={() => ctxToggle(item.id)} title={item.status === 'yayinda' ? 'Yayından Kaldır' : 'Yayına Al'} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
                                                    {item.status === 'yayinda' ? <EyeOff size={15} /> : <Eye size={15} />}
                                                </button>
                                                <button onClick={() => openEdit(item)} title="Düzenle" className="p-1.5 rounded-lg text-gray-400 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors">
                                                    <Edit size={15} />
                                                </button>
                                                <button onClick={() => ctxDelete(item.id)} title="Sil" className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                                                    <Trash2 size={15} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                            {filtered.length === 0 && (
                                <tr><td colSpan={6} className="text-center py-12 text-gray-400 dark:text-gray-500">Haber bulunamadı</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* New / Edit Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center pt-4 px-4 overflow-y-auto">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-2xl w-full max-w-2xl mb-8 animate-fade-in">
                        {/* Modal Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-slate-800">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                                {editingId ? 'Haber Düzenle' : 'Yeni Haber Ekle'}
                            </h2>
                            <button onClick={() => setShowForm(false)} className="p-1.5 rounded-lg text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800">
                                <X size={18} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="px-6 py-5 space-y-5">
                            {/* Title */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">Başlık</label>
                                <input
                                    type="text"
                                    value={form.title}
                                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                                    placeholder="Haber başlığı..."
                                    className="w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none"
                                />
                            </div>

                            {/* Summary */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">Kısa Bilgi / Özet (Spot)</label>
                                <input
                                    type="text"
                                    value={form.summary}
                                    onChange={(e) => setForm({ ...form, summary: e.target.value })}
                                    placeholder="Haberin kısa açıklaması (opsiyonel — AI otomatik oluşturur)"
                                    className="w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none"
                                />
                            </div>

                            {/* ═══════════════════════════════════════════════ */}
                            {/* AI HABER YAZI BÖLÜMÜ */}
                            {/* ═══════════════════════════════════════════════ */}
                            <div className="relative rounded-2xl border-2 border-dashed border-purple-300 dark:border-purple-700 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/30 dark:to-blue-950/30 p-4">
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-1.5 rounded-lg text-white">
                                        <Sparkles size={14} />
                                    </div>
                                    <h3 className="text-sm font-bold text-purple-800 dark:text-purple-300">AI ile Haber Yaz</h3>
                                    <span className="text-[10px] font-semibold bg-purple-200 dark:bg-purple-800 text-purple-700 dark:text-purple-300 px-1.5 py-0.5 rounded-md uppercase">Beta</span>
                                </div>

                                <p className="text-xs text-purple-600 dark:text-purple-400 mb-3">
                                    Başlık ve kısa bilgiyi girin, AI sizin için SEO uyumlu, tarafsız ve profesyonel bir haber metni oluştursun.
                                </p>

                                <div className="flex flex-wrap items-center gap-3">
                                    {/* Son Dakika Toggle */}
                                    <button
                                        onClick={() => setIsSonDakika(!isSonDakika)}
                                        className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl transition-all duration-200 ${isSonDakika
                                            ? 'bg-red-600 text-white shadow-lg shadow-red-500/25'
                                            : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-slate-700 hover:border-red-300 dark:hover:border-red-700'
                                            }`}
                                    >
                                        <Zap size={13} className={isSonDakika ? 'animate-pulse' : ''} />
                                        Son Dakika
                                    </button>

                                    {/* Generate Button */}
                                    <button
                                        onClick={handleAiGenerate}
                                        disabled={isGenerating || !form.title.trim()}
                                        className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all duration-200 shadow-sm ${isGenerating
                                            ? 'bg-purple-400 dark:bg-purple-700 text-white cursor-wait'
                                            : !form.title.trim()
                                                ? 'bg-gray-200 dark:bg-slate-800 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                                                : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40'
                                            }`}
                                    >
                                        {isGenerating ? (
                                            <>
                                                <Loader2 size={14} className="animate-spin" />
                                                Yazılıyor...
                                            </>
                                        ) : (
                                            <>
                                                <Sparkles size={14} />
                                                {isSonDakika ? 'Son Dakika Haberi Yaz' : 'Haber Metni Oluştur'}
                                            </>
                                        )}
                                    </button>
                                </div>

                                {/* Son Dakika active info */}
                                {isSonDakika && (
                                    <div className="mt-3 flex items-start gap-2 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-xl px-3 py-2">
                                        <Zap size={14} className="text-red-500 mt-0.5 flex-shrink-0" />
                                        <p className="text-xs text-red-600 dark:text-red-400">
                                            <strong>Son Dakika modu aktif:</strong> Metin kısa, net ve hızlı okunabilir olacak. İlk paragraf gelişmenin özünü verecek.
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Category + Status */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className={form.category === 'Ekonomi' ? 'col-span-2 sm:col-span-1' : 'col-span-1'}>
                                    <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">Kategori</label>
                                    <select
                                        value={form.category}
                                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                                        className="w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none"
                                    >
                                        {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                {form.category === 'Ekonomi' && (
                                    <div className="col-span-2 sm:col-span-1">
                                        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">Alt Kategori (Opsiyonel)</label>
                                        <select
                                            value={form.subCategory}
                                            onChange={(e) => setForm({ ...form, subCategory: e.target.value })}
                                            className="w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none"
                                        >
                                            <option value="">Seçiniz...</option>
                                            {ekonomiSubCategories.map((sc) => <option key={sc} value={sc}>{sc}</option>)}
                                        </select>
                                    </div>
                                )}
                                <div className={form.category === 'Ekonomi' ? 'col-span-2' : 'col-span-1'}>
                                    <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">Durum</label>
                                    <select
                                        value={form.status}
                                        onChange={(e) => setForm({ ...form, status: e.target.value as NewsStatus })}
                                        className="w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none"
                                    >
                                        <option value="taslak">Taslak</option>
                                        <option value="yayinda">Yayında</option>
                                        <option value="pasif">Pasif</option>
                                    </select>
                                </div>
                            </div>

                            {/* Image + Scheduled Date */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">Görsel URL</label>
                                    <div className="relative">
                                        <Image size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                        <input
                                            type="text"
                                            value={form.image}
                                            onChange={(e) => setForm({ ...form, image: e.target.value })}
                                            placeholder="https://..."
                                            className="w-full pl-9 pr-4 py-2.5 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">Yayın Tarihi</label>
                                    <div className="relative">
                                        <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                        <input
                                            type="date"
                                            value={form.scheduledDate}
                                            onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })}
                                            className="w-full pl-9 pr-4 py-2.5 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Rich Text Editor (simple) */}
                            <div>
                                <div className="flex items-center justify-between mb-1.5">
                                    <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400">İçerik</label>
                                    <div className="flex items-center gap-2">
                                        {aiGenerated && (
                                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30 px-2 py-0.5 rounded-md">
                                                <Sparkles size={10} />
                                                AI tarafından oluşturuldu
                                            </span>
                                        )}
                                        {form.content && (
                                            <button
                                                onClick={handleCopyContent}
                                                className="inline-flex items-center gap-1 text-[10px] font-semibold text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                                            >
                                                {copied ? <Check size={10} className="text-green-500" /> : <Copy size={10} />}
                                                {copied ? 'Kopyalandı' : 'Kopyala'}
                                            </button>
                                        )}
                                    </div>
                                </div>
                                <div className={`border rounded-xl overflow-hidden transition-colors ${aiGenerated
                                    ? 'border-purple-300 dark:border-purple-700'
                                    : 'border-gray-200 dark:border-slate-700'
                                    }`}>
                                    <div className="flex items-center gap-0.5 px-2 py-1.5 bg-gray-50 dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700">
                                        {[
                                            { icon: Bold, label: 'Kalın' },
                                            { icon: Italic, label: 'İtalik' },
                                            { icon: Heading, label: 'Başlık' },
                                            { icon: Quote, label: 'Alıntı' },
                                            { icon: LinkIcon, label: 'Link' },
                                            { icon: Image, label: 'Görsel' },
                                        ].map((tool) => (
                                            <button
                                                key={tool.label}
                                                title={tool.label}
                                                className="p-1.5 rounded text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
                                            >
                                                <tool.icon size={14} />
                                            </button>
                                        ))}
                                    </div>
                                    <textarea
                                        ref={contentRef}
                                        value={form.content}
                                        onChange={(e) => { setForm({ ...form, content: e.target.value }); setAiGenerated(false); }}
                                        placeholder={isGenerating ? 'AI haber metni oluşturuyor...' : 'Haber içeriğini yazın veya AI ile otomatik oluşturun...'}
                                        rows={10}
                                        className={`w-full px-4 py-3 text-sm bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none resize-none transition-opacity ${isGenerating ? 'opacity-50 animate-pulse' : ''
                                            }`}
                                    />
                                </div>
                                {/* Word count */}
                                {form.content && (
                                    <div className="flex items-center justify-between mt-1.5 text-[10px] text-gray-400">
                                        <span>{form.content.split(/\s+/).filter(Boolean).length} kelime · {form.content.length} karakter</span>
                                        <span>~{Math.ceil(form.content.split(/\s+/).filter(Boolean).length / 200)} dk okuma</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 dark:border-slate-800">
                            <button onClick={() => setShowForm(false)} className="px-4 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                                İptal
                            </button>
                            <button onClick={saveNews} className="px-5 py-2.5 text-sm font-semibold bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors shadow-sm">
                                {editingId ? 'Güncelle' : 'Kaydet'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

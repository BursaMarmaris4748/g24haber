import { useState } from 'react';
import { Plus, Play, Trash2, Edit, X, ExternalLink } from 'lucide-react';

interface VideoEntry {
    id: number;
    title: string;
    description: string;
    category: string;
    url: string;
    thumbnail: string;
    date: string;
}

const initialVideos: VideoEntry[] = [
    {
        id: 1, title: "Cumhurbaşkanı Erdoğan'ın çevre zirvesi konuşması",
        description: 'Cumhurbaşkanı İstanbul zirvesinde çevre konusunda önemli mesajlar verdi.',
        category: 'Gündem', url: 'https://youtube.com/watch?v=example1',
        thumbnail: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=400&h=225&fit=crop',
        date: '2026-02-22',
    },
    {
        id: 2, title: 'Fenerbahçe maç özeti',
        description: 'Avrupa kupası karşılaşmasından önemli anlar.',
        category: 'Spor', url: 'https://youtube.com/watch?v=example2',
        thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=225&fit=crop',
        date: '2026-02-21',
    },
    {
        id: 3, title: 'Yapay zeka ve geleceğimiz',
        description: 'Teknoloji uzmanlarıyla yapay zeka üzerine panel.',
        category: 'Teknoloji', url: 'https://youtube.com/watch?v=example3',
        thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=225&fit=crop',
        date: '2026-02-20',
    },
    {
        id: 4, title: 'Ankara metro projesi tanıtımı',
        description: 'Yeni metro hattı hakkında detaylı bilgiler.',
        category: 'Ankara', url: 'https://youtube.com/watch?v=example4',
        thumbnail: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=225&fit=crop',
        date: '2026-02-19',
    },
];

const categories = ['Gündem', 'Politika', 'Ekonomi', 'Dünya', 'Spor', 'Teknoloji', 'Sağlık', 'Kültür', 'Ankara'];

export default function VideoManager() {
    const [videos, setVideos] = useState(initialVideos);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [form, setForm] = useState({ title: '', description: '', category: 'Gündem', url: '', thumbnail: '' });

    const openNew = () => {
        setForm({ title: '', description: '', category: 'Gündem', url: '', thumbnail: '' });
        setEditingId(null);
        setShowForm(true);
    };

    const openEdit = (v: VideoEntry) => {
        setForm({ title: v.title, description: v.description, category: v.category, url: v.url, thumbnail: v.thumbnail });
        setEditingId(v.id);
        setShowForm(true);
    };

    const save = () => {
        if (!form.title.trim()) return;
        if (editingId) {
            setVideos(videos.map((v) => v.id === editingId ? { ...v, ...form } : v));
        } else {
            setVideos([{ id: Date.now(), ...form, date: new Date().toISOString().slice(0, 10) }, ...videos]);
        }
        setShowForm(false);
    };

    const remove = (id: number) => setVideos(videos.filter((v) => v.id !== id));

    return (
        <div className="space-y-6">
            {/* Page Title */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Video Yönetimi</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{videos.length} video</p>
                </div>
                <button onClick={openNew} className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-red-700 transition-colors shadow-sm">
                    <Plus size={16} />
                    Video Ekle
                </button>
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {videos.map((v) => (
                    <div key={v.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 overflow-hidden group hover:shadow-lg transition-shadow">
                        {/* Thumbnail */}
                        <div className="relative aspect-video bg-gray-100 dark:bg-slate-800">
                            <img src={v.thumbnail} alt={v.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                                    <Play size={20} className="text-red-600 ml-0.5" fill="currentColor" />
                                </div>
                            </div>
                            <span className="absolute top-2 left-2 text-xs font-semibold bg-red-600 text-white px-2 py-0.5 rounded-md">{v.category}</span>
                        </div>
                        {/* Info */}
                        <div className="p-4">
                            <h3 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 mb-1">{v.title}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mb-3">{v.description}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-gray-400">{v.date}</span>
                                <div className="flex items-center gap-1">
                                    <a href={v.url} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
                                        <ExternalLink size={14} />
                                    </a>
                                    <button onClick={() => openEdit(v)} className="p-1.5 rounded-lg text-gray-400 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors">
                                        <Edit size={14} />
                                    </button>
                                    <button onClick={() => remove(v.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add/Edit Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center pt-12 px-4 overflow-y-auto">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-2xl w-full max-w-lg mb-8 animate-fade-in">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-slate-800">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">{editingId ? 'Video Düzenle' : 'Video Ekle'}</h2>
                            <button onClick={() => setShowForm(false)} className="p-1.5 rounded-lg text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800"><X size={18} /></button>
                        </div>
                        <div className="px-6 py-5 space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">Başlık</label>
                                <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Video başlığı..." className="w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">Açıklama</label>
                                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Video açıklaması..." rows={3} className="w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none resize-none" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">Video URL (YouTube / Harici Link)</label>
                                <input type="text" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://youtube.com/watch?v=..." className="w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">Kategori</label>
                                    <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none">
                                        {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">Thumbnail URL</label>
                                    <input type="text" value={form.thumbnail} onChange={(e) => setForm({ ...form, thumbnail: e.target.value })} placeholder="https://..." className="w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 outline-none" />
                                </div>
                            </div>
                            {/* Preview */}
                            {form.thumbnail && (
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">Önizleme</label>
                                    <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100 dark:bg-slate-800">
                                        <img src={form.thumbnail} alt="Önizleme" className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 flex items-center justify-center"><div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center"><Play size={20} className="text-red-600 ml-0.5" fill="currentColor" /></div></div>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 dark:border-slate-800">
                            <button onClick={() => setShowForm(false)} className="px-4 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">İptal</button>
                            <button onClick={save} className="px-5 py-2.5 text-sm font-semibold bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors shadow-sm">{editingId ? 'Güncelle' : 'Kaydet'}</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

import { useState } from 'react';
import { Shield, UserCheck, Bell, Sun, Moon, Save } from 'lucide-react';

interface UserRole {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'editor';
    avatar: string;
}

const users: UserRole[] = [
    { id: 1, name: 'Ahmet Yılmaz', email: 'ahmet@g24haber.com', role: 'admin', avatar: 'A' },
    { id: 2, name: 'Elif Demir', email: 'elif@g24haber.com', role: 'editor', avatar: 'E' },
    { id: 3, name: 'Mehmet Kaya', email: 'mehmet@g24haber.com', role: 'editor', avatar: 'M' },
    { id: 4, name: 'Zeynep Aksoy', email: 'zeynep@g24haber.com', role: 'editor', avatar: 'Z' },
];

export default function SettingsPage() {
    const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
    const [breakingNotif, setBreakingNotif] = useState(true);
    const [publishNotif, setPublishNotif] = useState(true);
    const [showRamadanWidget, setShowRamadanWidget] = useState(() => {
        const stored = localStorage.getItem('showRamadanWidget');
        return stored !== null ? JSON.parse(stored) : true;
    });
    const [saved, setSaved] = useState(false);

    const toggleTheme = () => {
        document.documentElement.classList.toggle('dark');
        setIsDark(!isDark);
    };

    const handleSave = () => {
        localStorage.setItem('showRamadanWidget', JSON.stringify(showRamadanWidget));
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const Toggle = ({ enabled, onChange }: { enabled: boolean; onChange: () => void }) => (
        <button
            onClick={onChange}
            className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${enabled ? 'bg-red-600' : 'bg-gray-300 dark:bg-slate-700'
                }`}
        >
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${enabled ? 'translate-x-5' : ''}`} />
        </button>
    );

    return (
        <div className="space-y-6 max-w-3xl">
            {/* Title */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Ayarlar</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Sistem ve kullanıcı ayarları</p>
            </div>

            {/* Theme */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-5">
                <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    {isDark ? <Moon size={16} /> : <Sun size={16} />}
                    Tema Tercihi
                </h2>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-700 dark:text-gray-300">Koyu Mod</p>
                        <p className="text-xs text-gray-400 mt-0.5">Panel temasını değiştirin</p>
                    </div>
                    <Toggle enabled={isDark} onChange={toggleTheme} />
                </div>
                <div className="border-t border-gray-100 dark:border-slate-800 my-4" />
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-700 dark:text-gray-300">Ramazan İmsakiyesi</p>
                        <p className="text-xs text-gray-400 mt-0.5">Ana sayfada Ramazan imsakiyesi modülünü göster</p>
                    </div>
                    <Toggle enabled={showRamadanWidget} onChange={() => setShowRamadanWidget(!showRamadanWidget)} />
                </div>
            </div>

            {/* Notifications */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-5">
                <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Bell size={16} />
                    Bildirim Ayarları
                </h2>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-700 dark:text-gray-300">Son Dakika Bildirimi</p>
                            <p className="text-xs text-gray-400 mt-0.5">Son dakika haberi işaretlendiğinde bildirim gönder</p>
                        </div>
                        <Toggle enabled={breakingNotif} onChange={() => setBreakingNotif(!breakingNotif)} />
                    </div>
                    <div className="border-t border-gray-100 dark:border-slate-800" />
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-700 dark:text-gray-300">Yayın Bildirimi</p>
                            <p className="text-xs text-gray-400 mt-0.5">Haber yayına alındığında bildirim gönder</p>
                        </div>
                        <Toggle enabled={publishNotif} onChange={() => setPublishNotif(!publishNotif)} />
                    </div>
                </div>
            </div>

            {/* Users & Roles */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-5">
                <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Shield size={16} />
                    Kullanıcılar & Roller
                </h2>
                <div className="space-y-3">
                    {users.map((u) => (
                        <div key={u.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-800 rounded-xl">
                            <div className="flex items-center gap-3">
                                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold ${u.role === 'admin' ? 'bg-gradient-to-br from-red-500 to-orange-500' : 'bg-gradient-to-br from-blue-500 to-cyan-500'
                                    }`}>
                                    {u.avatar}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">{u.name}</p>
                                    <p className="text-xs text-gray-400">{u.email}</p>
                                </div>
                            </div>
                            <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg ${u.role === 'admin'
                                ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                }`}>
                                {u.role === 'admin' ? <Shield size={12} /> : <UserCheck size={12} />}
                                {u.role === 'admin' ? 'Admin' : 'Editör'}
                            </span>
                        </div>
                    ))}
                </div>
                <p className="text-xs text-gray-400 mt-3">
                    <strong>Admin:</strong> Tüm yetkiler &nbsp;|&nbsp; <strong>Editör:</strong> Sadece içerik ekleme/düzenleme
                </p>
            </div>

            {/* Save Button */}
            <div className="flex items-center gap-3">
                <button
                    onClick={handleSave}
                    className="inline-flex items-center gap-2 bg-red-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-red-700 transition-colors shadow-sm"
                >
                    <Save size={16} />
                    Kaydet
                </button>
                {saved && (
                    <span className="text-sm text-green-600 dark:text-green-400 font-medium animate-fade-in">
                        ✓ Ayarlar kaydedildi
                    </span>
                )}
            </div>
        </div>
    );
}

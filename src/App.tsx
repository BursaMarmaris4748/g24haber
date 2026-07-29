import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

// Pages
import HomePage from './pages/HomePage';
import ArticlePage from './sections/ArticlePage';
import CategoryPage from './sections/CategoryPage';
import CalculatorsPage from './sections/CalculatorsPage';
import MatchCenterPage from './sections/MatchCenterPage';
import WeatherPage from './sections/WeatherPage';
import TvPage from './sections/TvPage';
import RamadanPage from './sections/RamadanPage';

// Admin Pages
import AdminLayout from './admin/AdminLayout';
import DashboardHome from './admin/DashboardHome';
import NewsManager from './admin/NewsManager';
import VideoManager from './admin/VideoManager';
import ReactionsTracker from './admin/ReactionsTracker';
import SettingsPage from './admin/Settings';

// Scroll to top on route change
function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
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
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300">
      <ScrollToTopOnNavigate />
      <Routes>
        <Route path="/" element={<HomePage isDark={isDark} toggleDark={toggleDark} />} />
        <Route path="/haber/:slug" element={<ArticlePage />} />
        <Route path="/kategori/:slug" element={<CategoryPage isDark={isDark} toggleDark={toggleDark} />} />
        <Route path="/ekonomi/hesaplama-araclari" element={<CalculatorsPage />} />
        <Route path="/spor/mac-merkezi" element={<MatchCenterPage />} />
        <Route path="/hava-durumu" element={<WeatherPage isDark={isDark} toggleDark={toggleDark} />} />
        <Route path="/ramazan-imsakiyesi" element={<RamadanPage isDark={isDark} toggleDark={toggleDark} />} />
        <Route path="/tv" element={<TvPage isDark={isDark} toggleDark={toggleDark} />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="haberler" element={<NewsManager />} />
          <Route path="videolar" element={<VideoManager />} />
          <Route path="tepkiler" element={<ReactionsTracker />} />
          <Route path="ayarlar" element={<SettingsPage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;

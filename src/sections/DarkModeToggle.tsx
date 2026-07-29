import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem('g24-dark-mode');
    if (savedMode === 'true') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('g24-dark-mode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('g24-dark-mode', 'false');
    }
  };

  return (
    <button
      onClick={toggleDarkMode}
      className="fixed bottom-8 left-8 z-50 w-12 h-12 bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-full shadow-lg hover:scale-110 transition-all duration-300 flex items-center justify-center border border-gray-200 dark:border-gray-700"
      aria-label={isDark ? 'Aydınlık mod' : 'Karanlık mod'}
    >
      {isDark ? <Sun size={22} /> : <Moon size={22} />}
    </button>
  );
}

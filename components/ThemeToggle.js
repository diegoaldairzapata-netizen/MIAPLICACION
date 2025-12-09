function ThemeToggle() {
  try {
    const [theme, setTheme] = React.useState(() => {
      const saved = localStorage.getItem('casita-feliz-theme');
      return saved || 'light';
    });

    React.useEffect(() => {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('casita-feliz-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
      setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
      <button
        onClick={toggleTheme}
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
        aria-label="Cambiar tema"
        data-name="theme-toggle"
        data-file="components/ThemeToggle.js"
      >
        {theme === 'light' ? (
          <div className="icon-moon text-lg text-gray-700"></div>
        ) : (
          <div className="icon-sun text-lg text-yellow-400"></div>
        )}
      </button>
    );
  } catch (error) {
    console.error('ThemeToggle component error:', error);
    return null;
  }
}
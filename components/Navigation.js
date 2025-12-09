function Navigation({ activeView, setActiveView }) {
  try {
    const menuItems = [
      { id: 'all', label: 'Todos los Productos', icon: 'package' },
      { id: 'categories', label: 'Categorías', icon: 'folder' },
      { id: 'add', label: 'Agregar Producto', icon: 'plus-circle' }
    ];

    return (
      <nav className="bg-[var(--bg-main)] border-b border-[var(--border-color)] sticky top-0 z-40" data-name="navigation" data-file="components/Navigation.js">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <Logo />
            <div className="flex items-center gap-2 sm:gap-3">
              <ThemeToggle />
              <div className="flex gap-1">
              {menuItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`flex items-center gap-2 px-2 sm:px-4 py-2 rounded-lg transition-colors ${
                    activeView === item.id
                      ? 'bg-[var(--primary-color)] text-white'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--secondary-color)]'
                  }`}
                >
                  <div className={`icon-${item.icon} text-lg`}></div>
                  <span className="hidden md:inline font-medium">{item.label}</span>
                </button>
              ))}
              </div>
            </div>
          </div>
        </div>
      </nav>
    );
  } catch (error) {
    console.error('Navigation component error:', error);
    return null;
  }
}
function Logo() {
  try {
    return (
      <div className="flex items-center gap-2 sm:gap-3" data-name="logo" data-file="components/Logo.js">
        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
          <div className="icon-smile text-lg sm:text-xl text-white"></div>
        </div>
        <span className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">Casita Feliz</span>
      </div>
    );
  } catch (error) {
    console.error('Logo component error:', error);
    return null;
  }
}
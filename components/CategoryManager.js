function CategoryManager({ products, onCategoryClick }) {
  try {
    const categoryStats = products.reduce((acc, product) => {
      const category = product.category || 'Sin categoría';
      if (!acc[category]) {
        acc[category] = { count: 0, totalQuantity: 0 };
      }
      acc[category].count++;
      acc[category].totalQuantity += product.quantity;
      return acc;
    }, {});

    const categories = Object.keys(categoryStats).sort();

    return (
      <div className="max-w-4xl mx-auto" data-name="category-manager" data-file="components/CategoryManager.js">
        <div className="bg-[var(--bg-main)] rounded-xl shadow-sm border border-[var(--border-color)] p-4 sm:p-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-4 sm:mb-6">Gestión de Categorías</h2>
          {categories.length === 0 ? (
            <p className="text-center text-[var(--text-secondary)] py-6 sm:py-8 text-sm sm:text-base">No hay categorías disponibles</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => onCategoryClick(category)}
                  className="bg-[var(--bg-main)] rounded-xl shadow-sm border border-[var(--border-color)] p-4 hover:shadow-md transition-shadow text-left"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 sm:gap-3 mb-3">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[var(--secondary-color)] rounded-lg flex items-center justify-center flex-shrink-0">
                          <div className="icon-folder text-lg sm:text-xl text-[var(--primary-color)]"></div>
                        </div>
                        <h3 className="text-base sm:text-lg font-semibold text-[var(--text-primary)] truncate">{category}</h3>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-xs sm:text-sm text-[var(--text-secondary)]">
                        <div className="flex items-center gap-1">
                          <div className="icon-package text-sm sm:text-base"></div>
                          <span>{categoryStats[category].count} productos</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="icon-boxes text-sm sm:text-base"></div>
                          <span>{categoryStats[category].totalQuantity} unidades</span>
                        </div>
                      </div>
                    </div>
                    <div className="icon-chevron-right text-[var(--text-secondary)] text-base sm:text-lg"></div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('CategoryManager component error:', error);
    return null;
  }
}
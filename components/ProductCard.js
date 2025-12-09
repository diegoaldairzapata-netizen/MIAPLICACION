function ProductCard({ product, onUpdate, onDelete, onEdit }) {
  try {
    const stockPercentage = (product.quantity / product.maxStock) * 100;
    const isLowStock = product.quantity <= product.minStock;
    const isHighStock = product.quantity >= product.maxStock;

    return (
      <div className="bg-[var(--bg-main)] rounded-xl shadow-sm border border-[var(--border-color)] overflow-hidden" data-name="product-card" data-file="components/ProductCard.js">
        {product.imageUrl && (
          <div className="w-full h-40 sm:h-48 bg-[var(--secondary-color)] overflow-hidden">
            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="p-4 sm:p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-base sm:text-lg font-semibold text-[var(--text-primary)] truncate">{product.name}</h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 truncate">{product.category}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(product)}
              className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors"
            >
              <div className="icon-edit text-lg"></div>
            </button>
            <button
              onClick={() => onDelete(product.id)}
              className="text-[var(--text-secondary)] hover:text-red-500 transition-colors"
            >
              <div className="icon-trash-2 text-lg"></div>
            </button>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xl sm:text-2xl font-bold text-[var(--primary-color)]">{product.quantity}</span>
            <span className="text-xs sm:text-sm text-[var(--text-secondary)]">
              Min: {product.minStock} | Max: {product.maxStock}
            </span>
          </div>
          <div className="w-full h-2 bg-[var(--border-color)] rounded-full overflow-hidden">
            <div
              className={`h-full transition-all ${
                isLowStock ? 'bg-red-500' : isHighStock ? 'bg-green-500' : 'bg-yellow-500'
              }`}
              style={{ width: `${Math.min(stockPercentage, 100)}%` }}
            ></div>
          </div>
        </div>

        {isLowStock && (
          <div className="flex items-center gap-2 p-2 sm:p-3 bg-red-50 rounded-lg mb-3 sm:mb-4">
            <div className="icon-alert-circle text-red-600 text-base sm:text-lg flex-shrink-0"></div>
            <span className="text-xs sm:text-sm text-red-700">Stock bajo</span>
          </div>
        )}

        {isHighStock && (
          <div className="flex items-center gap-2 p-2 sm:p-3 bg-green-50 rounded-lg mb-3 sm:mb-4">
            <div className="icon-alert-triangle text-green-600 text-base sm:text-lg flex-shrink-0"></div>
            <span className="text-xs sm:text-sm text-green-700">Stock máximo</span>
          </div>
        )}

        <div className="flex gap-2 sm:gap-3">
          <button
            onClick={() => onUpdate(product.id, -1)}
            className="flex-1 btn bg-red-50 text-red-600 hover:bg-red-100 min-h-[44px]"
            disabled={product.quantity === 0}
          >
            <div className="icon-minus text-lg sm:text-xl"></div>
          </button>
          <button
            onClick={() => onUpdate(product.id, 1)}
            className="flex-1 btn bg-green-50 text-green-600 hover:bg-green-100 min-h-[44px]"
          >
            <div className="icon-plus text-lg sm:text-xl"></div>
          </button>
        </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ProductCard component error:', error);
    return null;
  }
}
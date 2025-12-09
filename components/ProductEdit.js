function ProductEdit({ product, onSave, onCancel }) {
  try {
    const [formData, setFormData] = React.useState({
      ...product,
      imageUrl: product.imageUrl || ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      if (formData.name && formData.category) {
        onSave(formData);
      }
    };

    const handleChange = (field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
      <div className="max-w-2xl mx-auto" data-name="product-edit" data-file="components/ProductEdit.js">
        <div className="bg-[var(--bg-main)] rounded-xl shadow-sm border border-[var(--border-color)] p-4 sm:p-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-4 sm:mb-6">Editar Producto</h2>
          
          {formData.imageUrl && (
            <div className="mb-4 sm:mb-6">
              <img src={formData.imageUrl} alt={formData.name} className="w-full h-48 sm:h-64 object-cover rounded-lg" />
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div>
              <label className="block text-sm sm:text-base font-medium text-[var(--text-primary)] mb-2">
                Nombre del Producto *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm sm:text-base font-medium text-[var(--text-primary)] mb-2">
                Categoría *
              </label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm sm:text-base font-medium text-[var(--text-primary)] mb-2">
                URL de Imagen
              </label>
              <input
                type="url"
                value={formData.imageUrl}
                onChange={(e) => handleChange('imageUrl', e.target.value)}
                className="input-field"
                placeholder="https://ejemplo.com/imagen.jpg"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-sm sm:text-base font-medium text-[var(--text-primary)] mb-2">
                  Stock Mínimo *
                </label>
                <input
                  type="number"
                  value={formData.minStock}
                  onChange={(e) => handleChange('minStock', parseInt(e.target.value) || 0)}
                  className="input-field"
                  min="0"
                  required
                />
              </div>
              <div>
                <label className="block text-sm sm:text-base font-medium text-[var(--text-primary)] mb-2">
                  Stock Máximo *
                </label>
                <input
                  type="number"
                  value={formData.maxStock}
                  onChange={(e) => handleChange('maxStock', parseInt(e.target.value) || 1)}
                  className="input-field"
                  min="1"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 sm:pt-6">
              <button type="submit" className="flex-1 btn btn-primary min-h-[48px]">
                Guardar Cambios
              </button>
              <button type="button" onClick={onCancel} className="flex-1 btn btn-secondary min-h-[48px]">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ProductEdit component error:', error);
    return null;
  }
}
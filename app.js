class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--bg-secondary)]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Algo salió mal</h1>
            <p className="text-[var(--text-secondary)] mb-4">Lo sentimos, ocurrió un error inesperado.</p>
            <button onClick={() => window.location.reload()} className="btn btn-primary">
              Recargar Página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [activeView, setActiveView] = React.useState('all');
    const [products, setProducts] = React.useState([]);
    const [notifications, setNotifications] = React.useState([]);
    const [editingProduct, setEditingProduct] = React.useState(null);

    React.useEffect(() => {
      const loaded = loadProducts();
      setProducts(loaded);
    }, []);

    const addNotification = (message, type) => {
      const id = Date.now();
      setNotifications(prev => [...prev, { id, message, type }]);
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== id));
      }, 5000);
    };

    const addProduct = (product) => {
      const newProduct = { ...product, id: Date.now() };
      const updated = [...products, newProduct];
      setProducts(updated);
      saveProducts(updated);
      addNotification('Producto agregado exitosamente', 'success');
      setActiveView('all');
    };

    const updateProduct = (id, quantity) => {
      const updated = products.map(p => {
        if (p.id === id) {
          const newQuantity = p.quantity + quantity;
          if (newQuantity >= p.maxStock) {
            addNotification(`${p.name} ha alcanzado el stock máximo`, 'danger');
          }
          if (newQuantity <= p.minStock) {
            addNotification(`${p.name} está en stock mínimo`, 'success');
          }
          return { ...p, quantity: Math.max(0, newQuantity) };
        }
        return p;
      });
      setProducts(updated);
      saveProducts(updated);
    };

    const deleteProduct = (id) => {
      const updated = products.filter(p => p.id !== id);
      setProducts(updated);
      saveProducts(updated);
      addNotification('Producto eliminado', 'success');
    };

    const editProduct = (product) => {
      setEditingProduct(product);
      setActiveView('edit');
    };

    const saveEditedProduct = (updatedProduct) => {
      const updated = products.map(p => 
        p.id === updatedProduct.id ? updatedProduct : p
      );
      setProducts(updated);
      saveProducts(updated);
      addNotification('Producto actualizado exitosamente', 'success');
      setEditingProduct(null);
      setActiveView('all');
    };

    const groupedProducts = products.reduce((acc, product) => {
      const category = product.category || 'Sin categoría';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(product);
      return acc;
    }, {});

    const categories = Object.keys(groupedProducts).sort();

    return (
      <div className="min-h-screen bg-[var(--bg-secondary)]" data-name="app" data-file="app.js">
        <Navigation activeView={activeView} setActiveView={setActiveView} />
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
          {activeView === 'add' ? (
            <ProductForm onSubmit={addProduct} onCancel={() => setActiveView('all')} />
          ) : activeView === 'edit' ? (
            <ProductEdit 
              product={editingProduct} 
              onSave={saveEditedProduct} 
              onCancel={() => { setEditingProduct(null); setActiveView('all'); }} 
            />
          ) : activeView === 'categories' ? (
            <CategoryManager 
              products={products} 
              onCategoryClick={(category) => setActiveView('all')} 
            />
          ) : (
            <div className="space-y-6 sm:space-y-8">
              {categories.length === 0 ? (
                <div className="text-center py-8 sm:py-12">
                  <p className="text-[var(--text-secondary)] text-base sm:text-lg">No hay productos</p>
                </div>
              ) : (
                categories.map(category => (
                  <div key={category} className="bg-[var(--bg-main)] rounded-xl shadow-sm border border-[var(--border-color)] p-4 sm:p-6">
                    <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-4 sm:mb-6">{category}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                      {groupedProducts[category].map(product => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          onUpdate={updateProduct}
                          onDelete={deleteProduct}
                          onEdit={editProduct}
                        />
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
        <Notification notifications={notifications} />
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
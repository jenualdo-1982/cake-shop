import { useApp } from '../context/AppContext';

export function Navbar() {
  const { cartCount, toggleCart, setCurrentPage } = useApp();
  
  const menuItems = [
    { id: 'home', label: 'Главная' },
    { id: 'catalog', label: 'Каталог' },
    { id: 'about', label: 'О нас' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Логотип */}
          <button 
            onClick={() => setCurrentPage('home')}
            className="flex items-center space-x-2"
          >
            <div className="text-3xl">🎂</div>
            <div>
              <h1 className="text-2xl font-bold text-pink-600">CakeShop</h1>
              <p className="text-xs text-gray-500">Сладкая радость</p>
            </div>
          </button>

          {/* Меню */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className="text-gray-700 hover:text-pink-600 font-medium transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Корзина */}
          <div className="flex items-center space-x-6">
            <button 
              onClick={toggleCart}
              className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <span className="text-2xl">🛒</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Мобильное меню */}
          <button className="md:hidden text-2xl">☰</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
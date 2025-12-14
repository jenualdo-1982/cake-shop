import { useState } from 'react';
import { ProductCard } from './components/ProductCard';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cakes = [
    {
      id: 1,
      name: "Шоколадный рай",
      price: "1 890",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
      description: "Нежный шоколадный бисквит с кремом из бельгийского шоколада"
    },
    {
      id: 2,
      name: "Фруктовое наслаждение",
      price: "2 150",
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop",
      description: "Ванильный бисквит со свежими сезонными фруктами"
    },
    {
      id: 3,
      name: "Красный бархат",
      price: "2 450",
      image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=400&h=300&fit=crop",
      description: "Классический американский торт с крем-чизом"
    },
    {
      id: 4,
      name: "Медовик",
      price: "1 950",
      image: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=400&h=300&fit=crop",
      description: "Традиционный русский торт с медовыми коржами"
    },
    {
      id: 5,
      name: "Птичье молоко",
      price: "2 300",
      image: "https://images.unsplash.com/photo-1519861531473-920034658307?w=400&h=300&fit=crop",
      description: "Воздушное суфле на нежном бисквите"
    },
    {
      id: 6,
      name: "Тирамису",
      price: "2 600",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
      description: "Итальянский десерт с кофейной пропиткой"
    }
  ];

  const addToCart = (cake) => {
    const newCart = [...cartItems, { ...cake, quantity: 1 }];
    setCartItems(newCart);
    alert(`Торт "${cake.name}" добавлен в корзину!`);
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id, change) => {
    setCartItems(cartItems.map(item => {
      if (item.id === id) {
        const newQuantity = (item.quantity || 1) + change;
        if (newQuantity < 1) return null;
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(Boolean));
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const price = parseInt(item.price.replace(/\s/g, '')) || 0;
      return total + (price * (item.quantity || 1));
    }, 0);
  };

  return (
    <div className="min-h-screen">
      {/* Красивый анимированный фон */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-rose-50 to-purple-100"></div>
        
        {/* Анимированные элементы фона */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-rose-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
        
        {/* Декоративные элементы */}
        <div className="absolute top-10 left-10 text-6xl opacity-10">🍰</div>
        <div className="absolute top-20 right-20 text-6xl opacity-10">🎂</div>
        <div className="absolute bottom-20 left-1/3 text-6xl opacity-10">🍩</div>
        <div className="absolute bottom-10 right-10 text-6xl opacity-10">🧁</div>
      </div>

      {/* Навигация */}
      <nav className="glass-effect sticky top-0 z-40 mb-8 mx-4 mt-4 rounded-2xl shadow-xl">
        <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
          <button 
            onClick={() => setCurrentPage('home')}
            className="flex items-center space-x-3 group"
          >
            <div className="text-4xl transition-transform group-hover:scale-110 group-hover:rotate-12">🎂</div>
            <div className="text-left">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                CakeShop
              </h1>
              <p className="text-sm text-gray-600">Сладкая радость</p>
            </div>
          </button>
          
          <div className="flex items-center space-x-8">
            {['Главная', 'Каталог', 'О нас', 'Контакты'].map((item) => (
              <button
                key={item}
                onClick={() => setCurrentPage(item === 'Каталог' ? 'catalog' : 'home')}
                className="text-gray-700 hover:text-pink-600 font-medium transition-colors"
              >
                {item}
              </button>
            ))}
            
            <button 
              onClick={toggleCart}
              className="relative p-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              <span className="text-2xl">🛒</span>
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-pink-600 text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow">
                  {cartItems.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Основной контент */}
      <div className="relative max-w-7xl mx-auto px-4">
        <div className="glass-effect rounded-3xl shadow-2xl p-8 mb-8">
          <h1 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            {currentPage === 'home' ? 'Самые вкусные торты в городе! 🎂' : 'Наш каталог тортов 🍰'}
          </h1>
          
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Побалуйте себя и близких невероятными десертами от наших кондитеров. 
            Каждый торт — настоящее произведение искусства!
          </p>
          
          {/* Карточки товаров */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cakes.map(cake => (
              <ProductCard
                key={cake.id}
                {...cake}
                onAddToCart={() => addToCart(cake)}
              />
            ))}
          </div>
        </div>

        {/* Преимущества */}
        <div className="glass-effect rounded-3xl shadow-2xl p-8 mb-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Почему выбирают нас? ✨
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '⭐', title: 'Премиум качество', text: 'Натуральные ингредиенты' },
              { icon: '🚚', title: 'Быстрая доставка', text: 'За 2 часа в город' },
              { icon: '🎨', title: 'Индивидуальный дизайн', text: 'По вашему эскизу' },
              { icon: '🏆', title: 'Лучшие отзывы', text: '1000+ довольных клиентов' }
            ].map((item, index) => (
              <div key={index} className="bg-white/50 p-6 rounded-2xl text-center hover:bg-white transition-colors">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{item.title}</h3>
                <p className="text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Корзина */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-end p-4">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={toggleCart}
          ></div>
          
          <div className="relative glass-effect p-6 rounded-2xl shadow-2xl w-96 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                🛒 Ваша корзина
              </h3>
              <button 
                onClick={toggleCart}
                className="p-2 hover:bg-white/50 rounded-full transition-colors"
              >
                <span className="text-2xl">✕</span>
              </button>
            </div>
            
            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4 opacity-50">🛍️</div>
                <p className="text-gray-500 text-lg">Корзина пуста</p>
                <p className="text-gray-400 mt-2">Добавьте что-нибудь вкусненькое!</p>
              </div>
            ) : (
              <div>
                <div className="space-y-4">
                  {cartItems.map(item => (
                    <div key={item.id} className="bg-white/70 p-4 rounded-xl">
                      <div className="flex items-center space-x-4">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-bold">{item.name}</h4>
                          <p className="text-pink-600 font-bold">{item.price} ₽</p>
                          <div className="flex items-center space-x-3 mt-2">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center"
                            >
                              -
                            </button>
                            <span>{item.quantity || 1}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center"
                            >
                              +
                            </button>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="ml-4 text-sm text-red-500 hover:text-red-700"
                            >
                              Удалить
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xl font-bold">Итого:</span>
                    <span className="text-2xl font-bold text-pink-600">
                      {getTotalPrice().toLocaleString('ru-RU')} ₽
                    </span>
                  </div>
                  <button className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all">
                    Оформить заказ
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Футер */}
      <footer className="relative mt-16 bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500"></div>
        
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="text-4xl">🎂</div>
                <div>
                  <h3 className="text-2xl font-bold">CakeShop</h3>
                  <p className="text-gray-400">Сладкая радость с 2010 года</p>
                </div>
              </div>
              <p className="text-gray-400">
                Создаём вкуснейшие торты, которые делают ваши праздники незабываемыми.
              </p>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6">Контакты</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">📍</span>
                  <span className="text-gray-300">г. Москва, ул. Сладкая, 15</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🕒</span>
                  <span className="text-gray-300">Ежедневно 9:00-21:00</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">📞</span>
                  <a href="tel:+79991234567" className="text-gray-300 hover:text-white">
                    +7 (999) 123-45-67
                  </a>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6">Меню</h4>
              <div className="space-y-3">
                {['Главная', 'Каталог', 'О нас', 'Контакты'].map((item) => (
                  <button
                    key={item}
                    onClick={() => setCurrentPage(item === 'Каталог' ? 'catalog' : 'home')}
                    className="block text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            <p>© 2024 CakeShop. Все права защищены. Сделано с ❤️ и 🎂</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
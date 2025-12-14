import React from 'react';

export function Cart({ items, onRemove, onUpdateQuantity, onClose }) {
  const getTotalPrice = () => {
    return items.reduce((total, item) => {
      const price = parseInt(item.price.replace(/\s/g, '')) || 0;
      return total + (price * item.quantity);
    }, 0);
  };

  if (items.length === 0) {
    return (
      <div className="fixed right-4 top-20 bg-white p-6 rounded-xl shadow-2xl w-80 z-50">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">🛒 Корзина</h3>
          {onClose && (
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          )}
        </div>
        <p className="text-gray-500 text-center py-8">Корзина пуста</p>
      </div>
    );
  }

  return (
    <div className="fixed right-4 top-20 bg-white p-6 rounded-xl shadow-2xl w-80 max-h-[80vh] overflow-y-auto z-50">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold">🛒 Корзина</h3>
        {onClose && (
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        )}
      </div>
      
      <div className="space-y-4">
        {items.map(item => (
          <div key={item.id} className="flex items-center space-x-4 border-b pb-4">
            <img 
              src={item.image} 
              alt={item.name} 
              className="w-16 h-16 object-cover rounded"
            />
            <div className="flex-1">
              <h4 className="font-medium">{item.name}</h4>
              <p className="text-pink-600 font-bold">{item.price} ₽</p>
              <div className="flex items-center space-x-2 mt-2">
                <button 
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                >
                  -
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button 
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                >
                  +
                </button>
                <button 
                  onClick={() => onRemove(item.id)}
                  className="ml-4 text-red-500 hover:text-red-700 text-sm"
                >
                  Удалить
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-4 mt-4">
        <div className="flex justify-between font-bold text-lg mb-4">
          <span>Итого:</span>
          <span>{getTotalPrice().toLocaleString('ru-RU')} ₽</span>
        </div>
        <button className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-lg font-bold transition-colors">
          Оформить заказ
        </button>
      </div>
    </div>
  );
}

export default Cart;
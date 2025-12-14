import React from 'react';

export function ProductCard({ 
  id,
  name, 
  price, 
  image, 
  description,
  onAddToCart 
}) {
  return (
    <div className="bg-gradient-to-b from-white to-pink-50 rounded-2xl shadow-xl overflow-hidden border border-pink-100 hover:shadow-2xl transition-all duration-300 group">
      {/* Изображение */}
      <div className="relative overflow-hidden h-48">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
      </div>
      
      {/* Контент */}
      <div className="p-6">
        {/* Название - только один раз */}
        <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-pink-600 transition-colors">
          {name}
        </h3>
        
        {/* Описание */}
        {description && (
          <p className="text-gray-600 mb-4 line-clamp-2">
            {description}
          </p>
        )}
        
        {/* Цена и кнопка */}
        <div className="flex items-center justify-between mt-6">
          <div>
            <span className="text-sm text-gray-500">от</span>
            <span className="text-3xl font-bold text-pink-600 ml-2">
              {price} ₽
            </span>
          </div>
          
          <button 
            onClick={() => onAddToCart({ id, name, price, image, description })}
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center space-x-2"
          >
            <span>В корзину</span>
            <span className="text-lg">🛒</span>
          </button>
        </div>
        
        {/* Дополнительная информация */}
        <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100 text-sm text-gray-500">
          <div className="flex items-center space-x-2">
            <span>⭐ 4.9</span>
            <span>•</span>
            <span>🔥 Популярный</span>
          </div>
          <span>🍰 1.5 кг</span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
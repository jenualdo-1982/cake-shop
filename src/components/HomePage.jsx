export function HomePage() {
  return (
    <div>
      <section className="text-center py-16 bg-gradient-to-r from-pink-50 to-purple-50">
        <h1 className="text-5xl font-bold text-pink-600 mb-6">
          Добро пожаловать в магазин тортов!
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Самые вкусные торты на любой праздник. Свежая выпечка каждый день.
        </p>
        <button className="bg-pink-500 hover:bg-pink-600 text-white text-lg font-semibold px-8 py-3 rounded-full transition-colors">
          Смотреть каталог
        </button>
      </section>
    </div>
  );
}
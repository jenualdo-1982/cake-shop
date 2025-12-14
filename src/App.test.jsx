import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('Нажмите кнопку');

  const handleClick = () => {
    console.log('Кнопка нажата!');
    setCount(count + 1);
    setMessage(`Вы нажали ${count + 1} раз`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-4">Тест кнопок</h1>
      <p className="mb-4">{message}</p>
      <button 
        onClick={handleClick}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Нажми меня ({count})
      </button>
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Проверка Tailwind:</h2>
        <div className="bg-pink-500 text-white p-4 rounded">Этот текст должен быть на розовом фоне</div>
        <div className="text-pink-600 font-bold mt-4">Этот текст должен быть розовым и жирным</div>
      </div>
    </div>
  );
}

export default App;
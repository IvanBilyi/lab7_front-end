import React from 'react';
import './App.css';

// --- Імпорт компонентів для Завдання 1 ---
import Header from './components/Header';
import Content from './components/Content';
import Image from './components/Image';

// --- Імпорт компонентів для Завдання 2 ---
import GoodsCard from './components/GoodsCard';

// Дані для галереї (Завдання 2)
const goodsData = [
  { id: 1, name: 'Apple', price: 15, img: 'https://cdn-icons-png.flaticon.com/512/415/415733.png' },
  { id: 2, name: 'Pear', price: 20, img: 'https://cdn-icons-png.flaticon.com/128/415/415716.png' },
  { id: 3, name: 'Grape', price: 25, img: 'https://cdn-icons-png.flaticon.com/128/1412/1412542.png' },
  { id: 4, name: 'Peach', price: 18, img: 'https://cdn-icons-png.flaticon.com/128/6738/6738909.png' },
  { id: 5, name: 'Banana', price: 12, img: 'https://cdn-icons-png.flaticon.com/512/2909/2909761.png' },
  { id: 6, name: 'Strawberry', price: 30, img: 'https://cdn-icons-png.flaticon.com/512/590/590685.png' }
];

function App() {
  return (
    <div className="App">
      
      {/* --- ЗАВДАННЯ 1: РЕАЛІЗАЦІЯ ЛАБ. РОБ. №4 --- */}
      <h1>Завдання 1: Лабораторна робота №4 на React</h1>
      
      {/* Header - функціональний компонент.*/}
      <Header title="Білий Іван Віталійович" />
      
      {/* Content - класовий компонент.
        Містить логіку для перемикання кольорів елементів.
      */}
      <Content />
      
      {/* Image - функціональний компонент.
        Містить логіку для керування зображенням.
      */}
      <Image 
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/17-07-02-Maidan_Nezalezhnosti_RR74377-PANORAMA.jpg/1024px-17-07-02-Maidan_Nezalezhnosti_RR74377-PANORAMA.jpg"
        alt="Фотографія Києва"
      />
      
      <hr className="separator" />

      {/* --- ЗАВДАННЯ 2: ГАЛЕРЕЯ ТОВАРІВ --- */}
      <h1>Завдання 2: Галерея товарів</h1>
      
      <div className="gallery-container">
        {/* Використовую .map() для створення 6 компонентів GoodsCard.
          Передає дані через props 
        */}
        {goodsData.map(item => (
          <GoodsCard
            key={item.id}
            name={item.name}
            price={item.price}
            imageUrl={item.img}
          />
        ))}
      </div>

    </div>
  );
}

export default App;
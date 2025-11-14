import React, { useState } from 'react';

// Функціональний компонент з використанням хуків (useState)
function Image(props) {
  
  // 1. Ініціалізація стану для Завдання 2 з Лаб. №4
  const [isVisible, setIsVisible] = useState(true);
  const [width, setWidth] = useState(800); // Початкова ширина
  const initialWidth = 800; // Зберігає початкову ширину

  // 2. Обробники для кнопок
  const handleAdd = () => {
    setIsVisible(true);
    setWidth(initialWidth); // Повертає початковий розмір
  };

  const handleDelete = () => {
    setIsVisible(false);
  };

  const handleZoomIn = () => {
    // Збільшує ширину на 20%
    setWidth(prevWidth => prevWidth * 1.2);
  };

  const handleZoomOut = () => {
    // Зменшує ширину на 20%
    setWidth(prevWidth => prevWidth * 0.8);
  };

  return (
    <div className="image-container">
      <p>Фото міста:</p>
      
      {/* Умовний рендеринг: показує зображення, 
        тільки якщо isVisible === true 
      */}
      {isVisible && (
        <a href="https://kyivcity.gov.ua/" target="_blank" rel="noopener noreferrer">
          <img 
            src={props.src} 
            alt={props.alt}
            style={{ width: `${width}px`, maxWidth: '100%' }} 
          />
        </a>
      )}

      {/* Кнопки керування */}
      <div className="button-container">
        <button onClick={handleAdd}>Додати</button>
        <button onClick={handleZoomIn}>Збільшити</button>
        <button onClick={handleZoomOut}>Зменшити</button>
        <button onClick={handleDelete}>Видалити</button>
      </div>
    </div>
  );
}

export default Image;
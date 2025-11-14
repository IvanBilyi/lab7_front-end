import React from 'react';

// Компонент приймає 'props' 
function GoodsCard(props) {
  
  // Деструктуризую props для зручності
  const { imageUrl, name, price } = props;

  return (
    // Використовує дані з props для відображення
    <div className="goods-card">
      <img src={imageUrl} alt={name} className="goods-image" />
      <h3>{name}</h3>
      <p>Cost: {price} grn</p>
    </div>
  );
}

export default GoodsCard;
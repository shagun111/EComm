import React from 'react';

export default function ProductCard({ product }){
  return (
    <div className="card">
      <img src={product.image || 'https://picsum.photos/400/300'} alt={product.name} />
      <div className="name">{product.name}</div>
      <div className="price">₹ {product.price}</div>
      <div className="cat">{product.category}</div>
    </div>
  );
}

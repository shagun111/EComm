import React from 'react';
import ProductCard from './ProductCard';

export default function ProductList({ products }){
  if(!products || products.length===0) return <p>No products found.</p>;
  return (
    <div className="products">
      {products.map(p => <ProductCard key={p._id || p.name} product={p} />)}
    </div>
  );
}

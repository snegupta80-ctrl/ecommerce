import React from 'react';
import ProductGrid from '../components/ProductGrid';

const Shop = () => {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Shop Our Collection</h1>
        <ProductGrid />
      </div>
    </div>
  );
};

export default Shop;
import React from 'react';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import ProductGrid from '../components/ProductGrid';

const LandingPage = () => {
  return (
    <div>
      <Hero />
      <Categories />
      <ProductGrid />
    </div>
  );
};

export default LandingPage;
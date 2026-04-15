import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Categories from '../components/Categories';
import ProductGrid from '../components/ProductGrid';
import Gallery from '../components/Gallery';

const LandingPage = () => {
  return (
    <div>
      <Hero />
      <Features />
      <Categories />
      <ProductGrid />
      <Gallery />
    </div>
  );
};

export default LandingPage;
import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Categories from '../components/Categories';
import ProductGrid from '../components/ProductGrid';
import Gallery from '../components/Gallery';
import BottomFeatures from '../components/BottomFeatures';

const LandingPage = () => {
  return (
    <div>
      <Hero />
      <Features />
      <Categories />
      <ProductGrid />
      <Gallery />
      <BottomFeatures />
    </div>
  );
};

export default LandingPage;
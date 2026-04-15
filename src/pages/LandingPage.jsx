import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Categories from '../components/Categories';
import ProductGrid from '../components/ProductGrid';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import BottomFeatures from '../components/BottomFeatures';

const LandingPage = () => {
  return (
    <div>
      <Hero />
      <Features />
      <Categories />
      <ProductGrid />
      <Gallery />
      <Testimonials />
      <BottomFeatures />
    </div>
  );
};

export default LandingPage;
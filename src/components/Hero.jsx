import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-pink-100 to-rose-200 py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
          Fresh Picks Just for You
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          Discover elegant and creative products with a touch of rose-inspired beauty.
        </p>
        <button className="bg-pink-600 text-white px-8 py-3 rounded-full hover:bg-pink-700 transition duration-300 shadow-lg">
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default Hero;
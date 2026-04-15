import React from 'react';

const Hero = () => {
  return (
    <section
      className="relative overflow-hidden bg-cover bg-center py-16 sm:py-20 md:py-24"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-pink-50/80 to-pink-100/95" />
      <div className="relative container mx-auto px-4 text-center">
        <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600 mb-2 sm:mb-4">
          Rose Collection
        </p>
        <h1 className="text-2xl sm:text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4 sm:mb-6">
          Discover elegant essentials crafted for modern glamour.
        </h1>
        <p className="mx-auto max-w-2xl text-sm sm:text-base md:text-lg text-gray-600 mb-6 sm:mb-10 px-2">
          Explore premium rose-inspired fashion and beauty pieces with refined style,
          smooth transitions, and effortless luxury.
        </p>
        <button className="inline-flex items-center justify-center gap-2 sm:gap-3 bg-pink-600 text-white px-6 sm:px-10 py-2 sm:py-3 rounded-full text-sm sm:text-base font-semibold shadow-xl shadow-pink-200/80 hover:bg-pink-700 transition duration-300">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 sm:h-5 sm:w-5">
            <path d="M5 12H19" />
            <path d="M12 5L19 12L12 19" />
          </svg>
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default Hero;
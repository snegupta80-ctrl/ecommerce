import React from 'react';

const Gallery = () => {
  const images = [
    'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=240&q=80',
    'https://images.unsplash.com/photo-1495121605193-b116b5b9c5d8?auto=format&fit=crop&w=240&q=80',
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=240&q=80',
    'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=240&q=80',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=240&q=80',
    'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=240&q=80',
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Style Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {images.map((image, index) => (
            <div key={index} className="overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition duration-300">
              <img src={image} alt={`Gallery ${index + 1}`} className="w-full h-32 object-cover hover:scale-105 transition duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
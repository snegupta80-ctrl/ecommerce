import React from 'react';

const ProductGrid = () => {
  const products = [
    { id: 1, name: 'Elegant Dress', price: '$99.99', image: 'https://picsum.photos/300/300?random=4' },
    { id: 2, name: 'Rose Necklace', price: '$49.99', image: 'https://picsum.photos/300/300?random=5' },
    { id: 3, name: 'Beauty Kit', price: '$79.99', image: 'https://picsum.photos/300/300?random=6' },
    { id: 4, name: 'Floral Scarf', price: '$29.99', image: 'https://picsum.photos/300/300?random=7' },
    { id: 5, name: 'Perfume', price: '$59.99', image: 'https://picsum.photos/300/300?random=8' },
    { id: 6, name: 'Handbag', price: '$129.99', image: 'https://picsum.photos/300/300?random=9' },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
              <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-pink-600 font-bold text-lg mb-4">{product.price}</p>
                <button className="w-full bg-pink-600 text-white py-2 rounded-full hover:bg-pink-700 transition duration-300">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
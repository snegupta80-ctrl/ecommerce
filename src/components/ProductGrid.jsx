import React from 'react';

const ProductGrid = () => {
  const products = [
    {
      id: 1,
      name: 'Accessories Charm Bracelet',
      price: '$49.99',
      image:
        'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 2,
      name: 'Makeup Glow Palette',
      price: '$39.99',
      image:
        'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 3,
      name: 'Clothing Silk Dress',
      price: '$119.99',
      image:
        'https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 4,
      name: 'Skincare Hydration Serum',
      price: '$59.99',
      image:
        'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 5,
      name: 'Accessories Rose Earrings',
      price: '$29.99',
      image:
        'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 6,
      name: 'Makeup Velvet Lipstick',
      price: '$24.99',
      image:
        'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 7,
      name: 'Clothing Cashmere Sweater',
      price: '$89.99',
      image:
        'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 8,
      name: 'Skincare Glow Mask',
      price: '$34.99',
      image:
        'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 9,
      name: 'Accessories Leather Handbag',
      price: '$149.99',
      image:
        'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80',
    },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-1 hover:shadow-2xl transition duration-300">
              <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{product.name}</h3>
                <p className="text-pink-600 font-bold text-lg mb-5">{product.price}</p>
                <button className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 rounded-full font-semibold hover:opacity-95 transition duration-300">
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
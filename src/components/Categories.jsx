import React from 'react';

const Categories = () => {
  const categories = [
    {
      name: 'Fashion',
      image:
        'https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Accessories',
      image:
        'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Beauty',
      image:
        'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Home & Garden',
      image:
        'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Electronics',
      image:
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <section id="categories" className="py-12 sm:py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-8 sm:mb-12">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg sm:shadow-xl overflow-hidden hover:-translate-y-1 hover:shadow-xl sm:hover:shadow-2xl transition duration-300"
            >
              <img src={category.image} alt={category.name} className="w-full h-32 sm:h-48 object-cover" />
              <div className="p-3 sm:p-6 text-center">
                <h3 className="text-sm sm:text-xl font-semibold text-gray-800">{category.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
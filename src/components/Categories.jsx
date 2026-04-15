import React from 'react';

const Categories = () => {
  const categories = [
    { name: 'Fashion', image: 'https://picsum.photos/300/200?random=1' },
    { name: 'Accessories', image: 'https://picsum.photos/300/200?random=2' },
    { name: 'Beauty', image: 'https://picsum.photos/300/200?random=3' },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
              <img src={category.image} alt={category.name} className="w-full h-48 object-cover" />
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800">{category.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
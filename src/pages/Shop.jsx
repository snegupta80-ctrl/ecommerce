import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import QuickViewModal from '../components/QuickViewModal';

const Shop = () => {
  const { products, addToCart, toggleWishlist, isInWishlist } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [localQuickView, setLocalQuickView] = useState(null);

  const categories = ['All', 'Accessories', 'Makeup', 'Clothing', 'Skincare'];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter((p) => p.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    alert('Added to cart!');
  };

  return (
    <div className="min-h-screen bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-center text-gray-900 mb-4">Shop Our Collection</h1>
          <p className="text-center text-gray-600 max-w-2xl mx-auto">
            Discover our premium selection of luxury fashion, beauty, and lifestyle products
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1">
            <div className="bg-pink-50 rounded-2xl p-6 border border-pink-100 sticky top-20">
              {/* Category Filter */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`block w-full text-left px-4 py-2 rounded-lg transition ${
                        selectedCategory === cat
                          ? 'bg-pink-600 text-white font-semibold'
                          : 'text-gray-700 hover:bg-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort Filter */}
              <div className="border-t border-pink-200 pt-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Sort By</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-2 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>

              {/* Product Count */}
              <div className="border-t border-pink-200 pt-8 mt-8">
                <p className="text-gray-600 text-sm">
                  Showing <span className="font-bold text-pink-600">{sortedProducts.length}</span> products
                </p>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortedProducts.map((product) => {
                const inWishlist = isInWishlist(product.id);
                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition duration-300 group"
                  >
                    {/* Image Container */}
                    <div className="relative h-64 bg-pink-50 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                      />
                      {/* Quick View Button */}
                      <button
                        onClick={() => setLocalQuickView(product)}
                        className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-40 transition duration-300 opacity-0 group-hover:opacity-100"
                      >
                        <span className="bg-white text-gray-900 px-6 py-2 rounded-full font-semibold">
                          Quick View
                        </span>
                      </button>
                      {/* Wishlist Button */}
                      <button
                        onClick={() => toggleWishlist(product)}
                        className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-110 transition duration-200"
                      >
                        <span>{inWishlist ? '❤️' : '🤍'}</span>
                      </button>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <p className="text-pink-600 text-xs font-semibold uppercase tracking-widest mb-2">
                        {product.category}
                      </p>
                      <Link
                        to={`/product/${product.id}`}
                        className="text-xl font-semibold text-gray-800 mb-3 hover:text-pink-600 transition block h-14 line-clamp-2"
                      >
                        {product.name}
                      </Link>
                      <div className="flex items-center gap-2 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                        <span className="text-xs text-gray-600">({product.reviews})</span>
                      </div>
                      <p className="text-pink-600 font-bold text-lg mb-5">${product.price}</p>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 rounded-full font-semibold hover:opacity-95 transition duration-300"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {localQuickView && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="relative">
            <button
              onClick={() => setLocalQuickView(null)}
              className="absolute -top-10 -right-10 text-white text-3xl hover:text-pink-300"
            >
              ✕
            </button>
            <QuickViewModal product={localQuickView} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Shop;
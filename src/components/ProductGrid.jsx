import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import QuickViewModal from './QuickViewModal';

const ProductGrid = () => {
  const { products, addToCart, toggleWishlist, isInWishlist, quickViewProduct, setQuickViewProduct } = useProducts();
  const [localQuickView, setLocalQuickView] = useState(null);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    alert('Added to cart!');
  };

  return (
    <section className="py-8 sm:py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-8 sm:mb-12">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product) => {
            const inWishlist = isInWishlist(product.id);
            return (
              <div
                key={product.id}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition duration-300 group"
              >
                {/* Image Container */}
                <div className="relative h-48 sm:h-64 bg-pink-50 overflow-hidden rounded-t-3xl">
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
                    <span className="bg-white text-gray-900 px-6 py-2 rounded-full font-semibold text-sm sm:text-base">
                      Quick View
                    </span>
                  </button>
                  {/* Wishlist Button */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-110 transition duration-200"
                  >
                    <span className={inWishlist ? '❤️' : '🤍'}>
                      {inWishlist ? '❤️' : '🤍'}
                    </span>
                  </button>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6">
                  <p className="text-pink-600 text-xs font-semibold uppercase tracking-widest mb-2">
                    {product.category}
                  </p>
                  <Link
                    to={`/product/${product.id}`}
                    className="text-base sm:text-xl font-semibold text-gray-800 mb-2 hover:text-pink-600 transition block truncate"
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
                  <p className="text-pink-600 font-bold text-base sm:text-lg mb-4 sm:mb-5">${product.price}</p>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-base hover:opacity-95 transition duration-300"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            );
          })}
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
    </section>
  );
};

export default ProductGrid;
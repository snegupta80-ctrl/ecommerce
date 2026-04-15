import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import QuickViewModal from '../components/QuickViewModal';
import { useState } from 'react';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { products, addToCart, toggleWishlist, isInWishlist } = useProducts();
  const [localQuickView, setLocalQuickView] = useState(null);

  const searchResults = useMemo(() => {
    if (!query) return products;
    return products.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase()) ||
      product.description?.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, products]);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    alert('Added to cart!');
  };

  return (
    <section className="min-h-screen bg-white py-8 sm:py-16 px-4">
      <div className="container mx-auto">
        <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-2">
          Search Results
        </h1>
        <p className="text-sm sm:text-base text-gray-600 mb-8">
          {query && (
            <>
              Found <span className="font-bold text-pink-600">{searchResults.length}</span> product{searchResults.length !== 1 ? 's' : ''} for "{query}"
            </>
          )}
          {!query && (
            <>
              Please enter a search term
            </>
          )}
        </p>

        {searchResults.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {searchResults.map((product) => {
              const inWishlist = isInWishlist(product.id);
              return (
                <div
                  key={product.id}
                  className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition duration-300 group"
                >
                  {/* Image Container */}
                  <div className="relative h-56 sm:h-64 bg-pink-50 overflow-hidden rounded-t-3xl">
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
                      className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 hover:text-pink-600 transition block truncate"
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
                    <p className="text-pink-600 font-bold text-base sm:text-lg mb-4 sm:mb-5">
                      ${product.price}
                    </p>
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
        ) : (
          <div className="text-center py-16">
            <p className="text-base sm:text-lg text-gray-600 mb-6">
              No products found for "{query}"
            </p>
            <Link
              to="/shop"
              className="inline-block bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 sm:px-10 py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-base hover:opacity-95 transition"
            >
              Browse All Products
            </Link>
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {localQuickView && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="relative">
            <button
              onClick={() => setLocalQuickView(null)}
              className="absolute -top-8 -right-8 text-white text-2xl sm:text-3xl hover:text-pink-300"
            >
              ✕
            </button>
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <div className="h-64 sm:h-80 bg-pink-50 rounded-2xl overflow-hidden">
                  <img
                    src={localQuickView.image}
                    alt={localQuickView.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-pink-600 text-xs font-semibold uppercase tracking-widest mb-2">
                    {localQuickView.category}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                    {localQuickView.name}
                  </h2>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`h-5 w-5 ${
                            i < Math.floor(localQuickView.rating)
                              ? 'text-yellow-400'
                              : 'text-gray-300'
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({localQuickView.reviews} reviews)</span>
                  </div>
                  <p className="text-gray-600 text-base sm:text-lg mb-6">
                    {localQuickView.description}
                  </p>
                  <p className="text-3xl sm:text-4xl font-bold text-pink-600 mb-6">
                    ${localQuickView.price}
                  </p>
                  <button
                    onClick={() => {
                      handleAddToCart(localQuickView);
                      setLocalQuickView(null);
                    }}
                    className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 rounded-full font-semibold text-base sm:text-lg hover:opacity-95 transition mb-4"
                  >
                    Add to Cart
                  </button>
                  <Link
                    to={`/product/${localQuickView.id}`}
                    onClick={() => setLocalQuickView(null)}
                    className="block text-center text-pink-600 hover:text-pink-700 font-semibold py-2 transition text-sm sm:text-base"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SearchResults;

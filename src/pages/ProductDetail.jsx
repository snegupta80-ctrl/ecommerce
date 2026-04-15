import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, isInWishlist } = useProducts();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-2xl text-gray-500">Product not found</p>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert('Added to cart!');
  };

  const reviews = [
    { name: 'Sarah M.', rating: 5, text: 'Absolutely love this! Perfect quality and fast shipping.' },
    { name: 'Emma L.', rating: 5, text: 'Such a beautiful product. Exceeded my expectations!' },
    { name: 'Jessica K.', rating: 4, text: 'Great product, very satisfied with my purchase.' },
  ];

  return (
    <section className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8 sm:py-16">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 sm:mb-8 text-pink-600 hover:text-pink-700 font-semibold flex items-center gap-2 text-sm sm:text-base"
        >
          ← Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 mb-12 sm:mb-16">
          {/* Product Image */}
          <div className="flex items-center justify-center bg-pink-50 rounded-3xl p-4 sm:p-8 h-56 sm:h-96">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          {/* Product Details */}
          <div>
            <div className="mb-6 sm:mb-8">
              <p className="text-pink-600 text-xs font-semibold uppercase tracking-widest mb-2">
                {product.category}
              </p>
              <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">{product.name}</h1>
              <div className="flex items-center gap-2 sm:gap-4 mb-4 sm:mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`h-4 w-4 sm:h-5 sm:w-5 ${
                        i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm sm:text-base text-gray-600">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
              <p className="text-gray-700 text-sm sm:text-lg leading-relaxed mb-6 sm:mb-8">{product.description}</p>
            </div>

            <div className="mb-6 sm:mb-8 border-y border-gray-200 py-4 sm:py-6">
              <p className="text-3xl sm:text-5xl font-bold text-pink-600 mb-2 sm:mb-4">${product.price}</p>
              <p className="text-gray-600 text-xs sm:text-sm">Free shipping on all orders</p>
            </div>

            {/* Quantity & Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div className="flex items-center border border-gray-300 rounded-full">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 sm:px-4 py-2 text-gray-600 hover:bg-pink-50 text-sm sm:text-base"
                >
                  −
                </button>
                <span className="px-4 sm:px-6 py-2 font-semibold text-sm sm:text-base">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 sm:px-4 py-2 text-gray-600 hover:bg-pink-50 text-sm sm:text-base"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-base hover:opacity-95 transition duration-300"
              >
                Add to Cart
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold transition duration-300 text-sm sm:text-base ${
                  inWishlist
                    ? 'bg-pink-100 text-pink-600 border border-pink-200'
                    : 'bg-gray-100 text-gray-600 border border-gray-200 hover:border-pink-200'
                }`}
              >
                ❤️
              </button>
            </div>

            {/* Product Details */}
            <div className="bg-pink-50 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Product Details</h3>
              <p className="text-gray-700 whitespace-pre-line text-xs sm:text-sm leading-relaxed">
                {product.details}
              </p>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="border-t border-gray-200 pt-8 sm:pt-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 sm:mb-12">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {reviews.map((review, idx) => (
              <div key={idx} className="bg-pink-50 rounded-2xl p-4 sm:p-6 border border-pink-100">
                <div className="flex items-center gap-2 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="font-semibold text-sm sm:text-base text-gray-900 mb-2">{review.name}</p>
                <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;

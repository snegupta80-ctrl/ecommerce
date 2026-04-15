import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';

const QuickViewModal = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useProducts();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert('Added to cart!');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-96 overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8">
          {/* Image */}
          <div className="flex items-center justify-center bg-pink-50 rounded-2xl h-72">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-pink-600 text-xs font-semibold uppercase tracking-widest mb-2">
                {product.category}
              </p>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{product.name}</h2>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center">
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
                </div>
                <span className="text-sm text-gray-600">({product.reviews} reviews)</span>
              </div>
              <p className="text-gray-700 text-sm mb-4 leading-relaxed">{product.description}</p>
              <p className="text-3xl font-bold text-pink-600 mb-6">${product.price}</p>
            </div>

            {/* Actions */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center border border-gray-300 rounded-full">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 text-gray-600"
                  >
                    −
                  </button>
                  <span className="px-4 py-1 font-semibold text-sm">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1 text-gray-600"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    inWishlist
                      ? 'bg-pink-100 text-pink-600'
                      : 'bg-gray-100 text-gray-600 hover:bg-pink-50'
                  }`}
                >
                  ❤️
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-2 rounded-full font-semibold hover:opacity-95 transition text-sm"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;

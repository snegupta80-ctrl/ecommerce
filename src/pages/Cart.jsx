import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateCartQuantity, getCartTotal, getCartItemCount } = useProducts();

  if (cart.length === 0) {
    return (
      <section className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
          <p className="text-sm sm:text-base text-gray-600 mb-8">Add some beautiful items to get started!</p>
          <Link
            to="/shop"
            className="inline-block bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 sm:px-10 py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-base hover:opacity-95 transition"
          >
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-white py-8 sm:py-16 px-4">
      <div className="container mx-auto">
        <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-8 sm:mb-12">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4 sm:space-y-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 sm:gap-6 bg-pink-50 rounded-2xl p-4 sm:p-6 border border-pink-100"
                >
                  {/* Product Image */}
                  <div className="w-24 h-24 flex-shrink-0 bg-white rounded-xl overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
                    <p className="text-gray-600 text-xs sm:text-sm mb-3">{item.category}</p>
                    <p className="text-pink-600 font-bold text-base sm:text-lg">${item.price}</p>
                  </div>

                  {/* Quantity & Remove */}
                  <div className="flex flex-col items-end justify-between gap-2">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-500 transition text-lg sm:text-2xl"
                    >
                      ✕
                    </button>
                    <div className="flex items-center border border-gray-300 rounded-full bg-white text-sm">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="px-2 sm:px-3 py-1 text-gray-600 hover:bg-pink-50"
                      >
                        −
                      </button>
                      <span className="px-2 sm:px-4 py-1 font-semibold text-xs sm:text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="px-2 sm:px-3 py-1 text-gray-600 hover:bg-pink-50"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-pink-50 rounded-3xl p-6 sm:p-8 border border-pink-100 sticky top-20">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-3 sm:space-y-4 mb-6 border-b border-pink-200 pb-6">
                <div className="flex justify-between text-sm sm:text-base text-gray-600">
                  <span>Subtotal</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600 font-semibold">FREE</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base text-gray-600">
                  <span>Tax</span>
                  <span>${(getCartTotal() * 0.1).toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between text-lg sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">
                <span>Total</span>
                <span className="text-pink-600">${(getCartTotal() * 1.1).toFixed(2)}</span>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-base hover:opacity-95 transition mb-4"
              >
                Proceed to Checkout
              </button>

              <Link
                to="/shop"
                className="block text-center text-pink-600 hover:text-pink-700 font-semibold py-2 sm:py-3 text-sm sm:text-base transition"
              >
                Continue Shopping
              </Link>

              <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-white rounded-xl text-xs sm:text-sm text-gray-600 text-center space-y-1">
                <div>✓ Free Shipping on All Orders</div>
                <div>✓ 30-Day Returns</div>
                <div>✓ Secure Checkout</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;

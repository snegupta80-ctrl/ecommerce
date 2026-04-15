import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const Header = () => {
  const { getCartItemCount } = useProducts();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-xl sm:text-2xl font-bold text-pink-600" onClick={() => setMobileMenuOpen(false)}>
            Rose
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="text-sm text-gray-700 hover:text-pink-600 transition">Home</Link>
            <Link to="/shop" className="text-sm text-gray-700 hover:text-pink-600 transition">Shop</Link>
            <a href="#categories" className="text-sm text-gray-700 hover:text-pink-600 transition">Categories</a>
            <a href="#about" className="text-sm text-gray-700 hover:text-pink-600 transition">About</a>
            <a href="#contact" className="text-sm text-gray-700 hover:text-pink-600 transition">Contact</a>
          </nav>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-sm mx-6">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 text-sm border border-gray-300 rounded-l-full focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-pink-600 text-white text-sm rounded-r-full hover:bg-pink-700 transition"
            >
              🔍
            </button>
          </form>

          {/* Cart Icon */}
          <div className="relative mr-4">
            <Link to="/cart" className="text-gray-700 hover:text-pink-600 transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h10a2 2 0 002-2v-3" />
              </svg>
            </Link>
            {getCartItemCount() > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                {getCartItemCount()}
              </span>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700 hover:text-pink-600 transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-100 pt-4 space-y-3">
            <Link
              to="/"
              className="block text-gray-700 hover:text-pink-600 transition font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className="block text-gray-700 hover:text-pink-600 transition font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Shop
            </Link>
            <a href="#categories" className="block text-gray-700 hover:text-pink-600 transition font-medium py-2">
              Categories
            </a>
            <a href="#about" className="block text-gray-700 hover:text-pink-600 transition font-medium py-2">
              About
            </a>
            <a href="#contact" className="block text-gray-700 hover:text-pink-600 transition font-medium py-2">
              Contact
            </a>
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="pt-4 border-t border-gray-100 mt-4 flex gap-2">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-pink-600 text-white text-sm rounded-full hover:bg-pink-700 transition"
              >
                🔍
              </button>
            </form>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
import React, { createContext, useContext, useState } from 'react';

const ProductContext = createContext();

const initialProducts = [
  {
    id: 1,
    name: 'Accessories Charm Bracelet',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80',
    category: 'Accessories',
    rating: 4.8,
    reviews: 124,
    description: 'A delicate charm bracelet with rose-gold plating and genuine gemstones. Perfect for everyday elegance.',
    details: 'Material: Rose gold plated brass\nStone: Cubic zirconia\nLength: Adjustable 6-8 inches\nCare: Keep away from water',
  },
  {
    id: 2,
    name: 'Makeup Glow Palette',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&q=80',
    category: 'Makeup',
    rating: 4.9,
    reviews: 89,
    description: 'A curated palette of 12 stunning glow shades with smooth, blendable textures.',
    details: 'Shades: 12\nFormulation: Silky powder\nLasting power: Up to 12 hours\nCruelty-free: Yes',
  },
  {
    id: 3,
    name: 'Clothing Silk Dress',
    price: 119.99,
    image: 'https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=400&q=80',
    category: 'Clothing',
    rating: 4.7,
    reviews: 45,
    description: 'An elegant silk dress with a flowing silhouette, perfect for special occasions.',
    details: 'Material: 100% silk\nCut: A-line\nColors: Available in 3 shades\nCare: Dry clean recommended',
  },
  {
    id: 4,
    name: 'Skincare Hydration Serum',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80',
    category: 'Skincare',
    rating: 4.6,
    reviews: 156,
    description: 'A lightweight serum packed with hyaluronic acid and rose extract for deep hydration.',
    details: 'Size: 30ml\nSkin types: All skin types\nVegan: Yes\nResults: Visible in 7 days',
  },
  {
    id: 5,
    name: 'Accessories Rose Earrings',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=400&q=80',
    category: 'Accessories',
    rating: 4.9,
    reviews: 203,
    description: 'Minimalist rose-inspired drop earrings with pearl accents.',
    details: 'Material: 18k gold plated\nStone: Freshwater pearl\nLength: 2 inches\nClosure: Post and back',
  },
  {
    id: 6,
    name: 'Makeup Velvet Lipstick',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
    category: 'Makeup',
    rating: 4.8,
    reviews: 267,
    description: 'A luxurious velvet matte lipstick with a comfortable, long-lasting formula.',
    details: 'Colors: 15 shades\nFormula: Vegan matte\nDurability: 16 hours\nCruelty-free: Yes',
  },
  {
    id: 7,
    name: 'Clothing Cashmere Sweater',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80',
    category: 'Clothing',
    rating: 4.9,
    reviews: 78,
    description: 'A premium cashmere blend sweater in soft pastel pink. Luxuriously soft and warm.',
    details: 'Material: 80% cashmere, 20% polyester\nColors: 5 colors available\nSizes: XS-XL\nCare: Hand wash',
  },
  {
    id: 8,
    name: 'Skincare Glow Mask',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=400&q=80',
    category: 'Skincare',
    rating: 4.7,
    reviews: 134,
    description: 'A pampering mask with rose clay and botanical extracts for radiant, glowing skin.',
    details: 'Size: 50ml\nFrequency: 1-2 times weekly\nTime: 10-15 minutes\nSkin types: Oily to combination',
  },
  {
    id: 9,
    name: 'Accessories Leather Handbag',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80',
    category: 'Accessories',
    rating: 4.8,
    reviews: 92,
    description: 'A sophisticated leather handbag with rose-gold hardware and multiple compartments.',
    details: 'Material: Italian leather\nDimensions: 12x8x5 inches\nStraps: Adjustable shoulder strap\nWeight: 1.2 lbs',
  },
];

export const ProductProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart((prevCart) =>
        prevCart.map((item) => (item.id === productId ? { ...item, quantity } : item))
      );
    }
  };

  const toggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.find((item) => item.id === product.id);
      if (exists) {
        return prevWishlist.filter((item) => item.id !== product.id);
      }
      return [...prevWishlist, product];
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <ProductContext.Provider
      value={{
        products: initialProducts,
        cart,
        wishlist,
        quickViewProduct,
        setQuickViewProduct,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        toggleWishlist,
        isInWishlist,
        clearCart,
        getCartTotal,
        getCartItemCount,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within ProductProvider');
  }
  return context;
};

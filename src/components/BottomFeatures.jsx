import React from 'react';

const BottomFeatures = () => {
  const features = [
    {
      title: 'Free Shipping',
      description: 'On all orders',
      icon: (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-100 text-pink-600 shadow-sm">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
            <path d="M3 12H5L7 8H17L19 12H21" />
            <path d="M5 20H7V16H5V20Z" />
            <path d="M17 20H19V16H17V20Z" />
            <path d="M7 8L5 4H3" />
            <path d="M10 15H14" />
          </svg>
        </div>
      ),
    },
    {
      title: '24/7 Support',
      description: 'Always here for you',
      icon: (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-100 text-pink-600 shadow-sm">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
            <path d="M12 1.5C7.30558 1.5 3.5 5.30558 3.5 10C3.5 13.8 6.06657 16.8329 9.5 17.7V20H7.5C6.67157 20 6 20.6716 6 21.5V22.5H18V21.5C18 20.6716 17.3284 20 16.5 20H14.5V17.7C17.9334 16.8329 20.5 13.8 20.5 10C20.5 5.30558 16.6944 1.5 12 1.5Z" />
            <path d="M12 7.5V10" />
            <path d="M12 12.5C12.5523 12.5 13 12.9477 13 13.5C13 14.0523 12.5523 14.5 12 14.5C11.4477 14.5 11 14.0523 11 13.5C11 12.9477 11.4477 12.5 12 12.5Z" />
          </svg>
        </div>
      ),
    },
    {
      title: 'Secure Payment',
      description: 'Safe checkout',
      icon: (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-100 text-pink-600 shadow-sm">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
            <path d="M5 8V6C5 4 6 3 8 3H16C18 3 19 4 19 6V8" />
            <path d="M21 8V18C21 19.1046 20.1046 20 19 20H5C3.89543 20 3 19.1046 3 18V8" />
            <path d="M8 12H16" />
            <path d="M8 16H14" />
          </svg>
        </div>
      ),
    },
    {
      title: 'Easy Returns',
      description: '30-day returns',
      icon: (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-100 text-pink-600 shadow-sm">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
            <path d="M4 17V15C4 10.58 7.58 7 12 7H13" />
            <path d="M20 7V9C20 13.42 16.42 17 12 17H11" />
            <path d="M7 10L4 7L7 4" />
            <path d="M17 14L20 17L17 20" />
          </svg>
        </div>
      ),
    },
  ];

  return (
    <section className="bg-white py-12 border-t border-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-start gap-4 rounded-3xl border border-pink-100 bg-pink-50/80 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
            >
              {feature.icon}
              <div>
                <h3 className="text-base font-semibold text-gray-900">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BottomFeatures;

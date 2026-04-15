import React from 'react';

const features = [
  {
    title: 'Free Shipping',
    description: 'Enjoy complimentary delivery on all orders with a cute pink touch.',
    icon: (
      <svg className="w-10 h-10 text-pink-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 9H5L8 4H16L19 9H21V18H18V20H16V18H8V20H6V18H3V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="7.5" cy="18.5" r="1.5" fill="currentColor" />
        <circle cx="16.5" cy="18.5" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Secure Payment',
    description: 'Checkout safely with trusted payment and gentle protection.',
    icon: (
      <svg className="w-10 h-10 text-pink-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L4 5V11C4 16.55 8.58 21.74 12 22C15.42 21.74 20 16.55 20 11V5L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 11L11 13L15 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: '24/7 Support',
    description: 'Cute customer care ready to help whenever you need it.',
    icon: (
      <svg className="w-10 h-10 text-pink-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 8C18 12.4183 14.4183 16 10 16C5.58172 16 2 12.4183 2 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 18H8C9.10457 18 10 18.8954 10 20V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 18H16C14.8954 18 14 18.8954 14 20V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Easy Return',
    description: 'Hassle-free returns with bright, simple steps.',
    icon: (
      <svg className="w-10 h-10 text-pink-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 11V7H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 7L8 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 13V17H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 17L16 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21C16.9706 21 21 16.9706 21 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const Features = () => {
  return (
    <section className="py-12 sm:py-16 bg-pink-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-pink-500 uppercase tracking-[0.35em] text-xs sm:text-sm font-semibold mb-2">Why Shop With Rose</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Cute perks for easy shopping</h2>
          <p className="text-pink-600 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            Soft, welcoming support and secure service from checkout to delivery.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white border border-pink-100 rounded-[32px] p-5 sm:p-8 shadow-[0_18px_60px_-35px_rgba(236,72,153,0.45)] hover:-translate-y-1 hover:shadow-[0_20px_70px_-40px_rgba(236,72,153,0.35)] transition-transform duration-300"
            >
              <div className="mb-4 sm:mb-6 inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-pink-100 shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">{feature.title}</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Fashion Enthusiast',
      text: 'Rose has completely transformed my shopping experience. The quality is unmatched and the service is phenomenal!',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      rating: 5,
    },
    {
      name: 'Emma L.',
      role: 'Beauty Lover',
      text: 'I love everything about this brand. From the aesthetic website to the premium products - simply perfection!',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      rating: 5,
    },
    {
      name: 'Jessica K.',
      role: 'Satisfied Customer',
      text: 'The attention to detail in every product is incredible. Rose is my go-to for all my styling needs.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
      rating: 5,
    },
    {
      name: 'Alexandra R.',
      role: 'Luxury Shopper',
      text: 'Outstanding quality and beautiful packaging. Every purchase feels like a special treat!',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white via-pink-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-pink-600 text-sm font-semibold uppercase tracking-[0.35em] mb-4">
            Love from Our Customers
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Customer Testimonials</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover what amazing customers are saying about their Rose experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="h-4 w-4 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 mb-6 text-sm leading-relaxed italic">{testimonial.text}</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{testimonial.name}</p>
                  <p className="text-gray-600 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 pt-20 border-t border-pink-100">
          <div className="text-center">
            <h3 className="text-4xl font-bold text-pink-600 mb-2">10K+</h3>
            <p className="text-gray-600">Happy Customers</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-bold text-pink-600 mb-2">4.9★</h3>
            <p className="text-gray-600">Average Rating</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-bold text-pink-600 mb-2">100%</h3>
            <p className="text-gray-600">Satisfaction Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

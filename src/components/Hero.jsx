import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="relative bg-gray-100 h-96 flex items-center animate-fade-in">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-50"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 animate-slide-up">Best Deals on Roofing & Pallet Coil Nails</h1>
        <p className="text-lg md:text-xl text-grey-700 mb-6 animate-slide-up delay-200">High-quality supplies for your construction projects.</p>
        <a href="#products" className="bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600 transition duration-300 animate-bounce">Explore Products</a>
      </div>
    </section>
  );
};

export default Hero;
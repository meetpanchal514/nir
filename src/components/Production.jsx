import React from 'react';

const Production = () => {
  return (
    <section id="production" className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 animate-fade-in">Planning and Production</h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto animate-slide-up delay-200">
          Our manufacturing process is built on precise planning and efficient systems, delivering coil nails that meet industry standards for strength, durability, and consistency.
        </p>
        <div className="mt-8 animate-fade-in-up">
        <img src="src/assets/nail-machine-about-us.jpg" alt="Production" className="rounded-lg shadow-lg mx-auto w-full max-w-xl"/>
        </div>
      </div>
    </section>
  );
};

export default Production;
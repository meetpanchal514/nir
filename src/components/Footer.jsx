import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-6 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p>&copy; 2025 Nir Trades. All rights reserved.</p>
        <div className="mt-4 space-x-4">
          <a href="#privacy" className="hover:text-yellow-400 transition duration-300">Privacy Policy</a>
          <a href="#terms" className="hover:text-yellow-400 transition duration-300">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React, { useState, useEffect } from 'react';

const Navbar = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpen]);

  return (
    <nav className="bg-gray-800 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <a href="/" className="text-2xl font-bold text-yellow-400 animate-fade-in">Nir Trades</a>
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="#home" className="hover:text-yellow-400 transition duration-300">Home</a>
            <a href="#products" className="hover:text-yellow-400 transition duration-300">Products</a>
            <a href="#production" className="hover:text-yellow-400 transition duration-300">Production</a>
            <a href="#contact" className="hover:text-yellow-400 transition duration-300">Contact</a>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="p-2 rounded-lg text-gray-900 sm:w-64 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-300 hover:bg-gray-100"
            />
            <button
              onClick={handleSearch}
              className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition duration-300 animate-bounce-slow focus:ring-2 focus:ring-yellow-400"
            >
              Search
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-gray-700">
          <div className="px-2 pt-2 pb-4 space-y-1">
            <a href="#home" className="block px-3 py-2 text-white hover:text-yellow-400 transition duration-300">Home</a>
            <a href="#products" className="block px-3 py-2 text-white hover:text-yellow-400 transition duration-300">Products</a>
            <a href="#production" className="block px-3 py-2 text-white hover:text-yellow-400 transition duration-300">Production</a>
            <a href="#contact" className="block px-3 py-2 text-white hover:text-yellow-400 transition duration-300">Contact</a>
            <form onSubmit={handleSearch} className="px-3 py-2">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-2 mb-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-300 hover:bg-gray-100"
              />
              <button
                type="submit"
                className="w-full bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition duration-300 animate-bounce-slow focus:ring-2 focus:ring-yellow-400"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
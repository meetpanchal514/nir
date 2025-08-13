import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Production from './components/Production';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProductDetail from './components/ProductDetail';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return (
    <div className="App">
      <Navbar onSearch={handleSearch} />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Products searchQuery={searchQuery} />
            <Production />
            <Contact />
          </>
        } />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="*" element={<div className="text-center py-16">Page Not Found</div>} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
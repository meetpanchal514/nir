import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Products = ({ searchQuery }) => {
  const navigate = useNavigate();
  const [products] = useState([
    { id: 1, name: 'Coil Nails', description: 'Engineered for roofing, siding, and framing with corrosion-resistant finishes.', images: ['/src/assets/coil-nails1.jpg', '/src/assets/coil-nails2.jpg', '/src/assets/coil-nails3.jpg'] },
    { id: 2, name: 'Heavy-Duty Pallets', description: 'Designed for safe and reliable transportation of construction materials.', images: ['/src/assets/pallets1.jpg', '/src/assets/pallets2.jpg', '/src/assets/pallets3.jpg'] },
    { id: 3, name: 'Nail Points/Tips', description: 'Diamond, blunt, and chisel points for optimal holding power.', images: ['/src/assets/nail-tips1.jpg', '/src/assets/nail-tips2.jpg', '/src/assets/nail-tips3.jpg'] },
  ]);
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(lowercasedQuery) ||
      product.description.toLowerCase().includes(lowercasedQuery)
    );
    setFilteredProducts(filtered);
  }, [searchQuery, products]);

  const handleDetails = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <section id="products" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-10 animate-fade-in">Our Trusted Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-gray-50 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 animate-fade-in-up"
            >
              <h3 className="text-xl font-semibold text-gray-900">{product.name}</h3>
              <p className="mt-2 text-gray-600">{product.description}</p>
              <button
                onClick={() => handleDetails(product.id)}
                className="mt-4 w-full bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition duration-300 animate-bounce-slow"
              >
                Details
              </button>
            </div>
          ))}
        </div>
        {/* <div className="mt-12 text-center">
          <blockquote className="text-lg italic text-gray-600 max-w-2xl mx-auto animate-fade-in">
            "We’ve been using these coil nails for over 6 months, and the performance has been excellent. No jamming, great hold!"
            <footer className="mt-2 text-gray-900 font-semibold">— Allen Jony, Client</footer>
          </blockquote>
        </div> */}
      </div>
    </section>
  );
};

export default Products;
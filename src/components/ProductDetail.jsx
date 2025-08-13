import React from 'react';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams();
  const products = {
    1: { name: 'Coil Nails', description: 'Engineered for roofing, siding, and framing with corrosion-resistant finishes.', images: ['/src/assets/coil-nails1.jpg', '/src/assets/coil-nails2.jpg', '/src/assets/coil-nails3.jpg'] },
    2: { name: 'Heavy-Duty Pallets', description: 'Designed for safe and reliable transportation of construction materials.', images: ['/src/assets/pallets1.jpg', '/src/assets/pallets2.jpg', '/src/assets/pallets3.jpg'] },
    3: { name: 'Nail Points/Tips', description: 'Diamond, blunt, and chisel points for optimal holding power.', images: ['/src/assets/nail-tips1.jpg', '/src/assets/nail-tips2.jpg', '/src/assets/nail-tips3.jpg'] },
  };
  const product = products[id];

  if (!product) return <div className="text-center py-16">Product not found</div>;

  return (
    <section className="py-16 bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in">{product.name}</h2>
        <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto animate-slide-up delay-200">{product.description}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {product.images.map((image, index) => (
            <img key={index} src={image} alt={`${product.name} image ${index + 1}`} className="w-full h-48 object-cover rounded-lg shadow-md animate-fade-in-up" />
          ))}
        </div>
        <a href="/" className="bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600 transition duration-300 animate-bounce-slow">
          Back to Products
        </a>
      </div>
    </section>
  );
};

export default ProductDetail;
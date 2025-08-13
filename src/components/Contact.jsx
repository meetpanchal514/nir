import React, { useState } from 'react';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000); // Reset after 3 seconds
  };

  return (
    <section id="contact" className="py-16 bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in">Contact Us</h2>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto animate-slide-up delay-200">
          Partner with Nir Trades for your construction needs. Reach out for support, inquiries, or to request a quote.
        </p>
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-6 animate-fade-in-up">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-lg text-gray-900 bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-300 hover:bg-gray-200"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-lg text-gray-900 bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-300 hover:bg-gray-200"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full p-4 rounded-lg text-gray-900 bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-300 hover:bg-gray-200"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600 transition duration-300 animate-bounce-slow focus:ring-2 focus:ring-yellow-400"
            >
              Send Message
            </button>
          </form>
        ) : (
          <div className="max-w-lg mx-auto bg-green-600 p-6 rounded-lg shadow-lg animate-slide-down">
            <p className="text-white text-lg">Thank you! Your message has been sent. We’ll get back to you soon.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Contact;
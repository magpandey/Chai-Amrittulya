import React from 'react';
import { Link } from 'react-router-dom';

const DiscoverMenu = () => {
  const hotBeverages = [
    { name: 'Green Tea', price: 20, description: 'Fresh & antioxidant rich' },
    { name: 'Sugar Free Chai', price: 20, description: 'Guilt‑free indulgence' },
    { name: 'Ghud Chai', price: 20, description: 'Traditional herbal blend' },
    { name: 'Coffee', price: 20, description: 'Bold & aromatic' },
  ];

  const coldBeverages = [
    { name: 'Orange Drink', price: 30, description: 'Refreshing citrus' },
    { name: 'Mango Milkshake', price: 30, description: 'Creamy & fruity' },
    { name: 'Nimbu Sharbat', price: 30, description: 'Tangy lemon' },
    { name: 'Masala Pes Sharbat', price: 30, description: 'Spiced cooler' },
    { name: 'Kala Khata', price: 30, description: 'Sweet & sour plum' },
    { name: 'Shahi Thandai', price: 30, description: 'Royal spiced milk' },
  ];

  const allItems = [...hotBeverages, ...coldBeverages];

  return (
    <section className="py-16 px-4 md:px-8 bg-white">
      <div className="container mx-auto max-w-4xl">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-amber-800 text-center mb-2 font-['Playfair_Display',serif]">
          Discover Menu <span className="text-amber-600">_</span>
        </h2>
        {/* Subheading */}
        <p className="text-gray-500 text-center mb-12">full chai & tea menu</p>

        {/* Menu List */}
        <div className="bg-gray-50 rounded-2xl shadow-sm divide-y divide-gray-200">
          {allItems.map((item, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 p-5 hover:bg-white transition-colors duration-150"
            >
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{item.description}</p>
              </div>
              <div className="sm:text-right">
                <span className="text-xl font-bold text-amber-600">₹{item.price}</span>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-10">
          <Link to="/gallery">
            <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-full transition duration-300 shadow-md">
              View All
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DiscoverMenu;
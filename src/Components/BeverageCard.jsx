import React from 'react';

const BeverageCard = ({ name, price, image, description = '' }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group">
      {/* Image Container */}
      <div className="h-40 overflow-hidden bg-amber-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 capitalize">{name}</h3>
        <p className="text-sm text-gray-500 mt-1">{description}</p>
        <div className="flex justify-between items-center mt-3">
          <span className="text-amber-700 font-bold text-xl">₹{price}</span>
        </div>
      </div>
    </div>
  );
};

export default BeverageCard;
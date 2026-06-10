import React from 'react';

const GalleryCard = ({ image, name }) => {
  return (
    <div className="group overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 bg-white">
      <div className="overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-3 text-center">
        <h3 className="text-md sm:text-lg font-semibold text-gray-800">{name}</h3>
      </div>
    </div>
  );
};

export default GalleryCard;
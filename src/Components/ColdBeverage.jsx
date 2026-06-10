import React, { useState, useEffect, useRef } from 'react';
import BeverageCard from './BeverageCard';

// Import your images (adjust paths and file names as needed)
import orangeDrinkImg from '../Images/orange-drink.jpg';
import mangoMilkshakeImg from '../Images/mango-milk-shake.jpg';
import nimbuSharbatImg from '../Images/nimbu-sharbat.jpg';
import masalaPesSharbatImg from '../Images/masala-pes-sharbat.jpg';
import kalaKhataImg from '../Images/kala-khatta-sharbat.jpg';


const ColdBeverages = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);
  const containerRef = useRef(null);

  const coldBeverages = [
    { name: 'Orange Drink', price: 30, description: 'Refreshing citrus', image: orangeDrinkImg },
    { name: 'Mango Milkshake', price: 30, description: 'Creamy & fruity', image: mangoMilkshakeImg },
    { name: 'Nimbu Sharbat', price: 30, description: 'Tangy lemon', image: nimbuSharbatImg },
    { name: 'Masala Pes Sharbat', price: 30, description: 'Spiced cooler', image: masalaPesSharbatImg },
    { name: 'Kala Khata', price: 30, description: 'Sweet & sour plum', image: kalaKhataImg },
    { name: 'Shahi Thandai', price: 30, description: 'Royal spiced milk', image: 'https://cdn.phototourl.com/free/2026-06-10-9c776ecb-e673-4736-8f68-44e4bee03199.png' },
    { name: 'Masala Peru Sharbat', price: 30, description: 'Spiced cooler', image: 'https://cdn.phototourl.com/free/2026-06-10-d60769b8-af88-4269-a352-c42df67a0d90.png' },
    { name: 'Cold Coffee', price: 30, description: 'Iced coffee delight', image: 'https://www.chaiamrittulya.com/img/cold-coffee.jpg' },
    { name: 'Chocolate milk shake', price: 30, description: 'Rich & creamy', image: 'https://www.chaiamrittulya.com/img/chocolate-milk-shake.jpg' },
    { name: 'Oreo Shake', price: 30, description: 'Cookies & cream', image: 'https://cdn.phototourl.com/free/2026-06-09-d07e76c9-472f-4e46-bfcf-9a04e5a6cb2d.jpg' },
    { name: 'Badam Shake', price: 30, description: 'Almond delight', image: 'https://www.chaiamrittulya.com/img/badam-shake.jpg' },

  ];

  const totalItems = coldBeverages.length;
  const maxIndex = Math.max(0, totalItems - itemsPerView);

  // Update items per view on window resize
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) setItemsPerView(1);
      else if (window.innerWidth < 768) setItemsPerView(2);
      else if (window.innerWidth < 1024) setItemsPerView(3);
      else setItemsPerView(4);
    };
    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

  // Auto slide (optional – comment out if you don't want auto)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (maxIndex + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const cardWidth = 100 / itemsPerView;

  return (
    <section className="py-16 px-4 md:px-8 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-amber-800 text-center mb-2 font-['Playfair_Display',serif]">
          Cold Beverages <span className="text-blue-600">(ठंडे पेय)</span>
        </h2>
        {/* Divider line */}
        <div className="w-24 h-1 bg-blue-500 mx-auto my-4 rounded-full"></div>
        {/* Paragraph */}
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12 leading-relaxed">
          Our Cold Beverages collection brings you a refreshing, chill experience with every sip.
          Crafted to cool you down on sunny days, brighten your afternoons, or accompany your moments
          of relaxation, our selection features timeless classics as well as flavorful modern blends.
        </p>

        {/* Carousel Container */}
        <div className="relative">
          {/* Previous Button */}
          {currentIndex > 0 && (
            <button
              onClick={handlePrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all -ml-4"
              aria-label="Previous"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Slider Track */}
          <div className="overflow-hidden">
            <div
              ref={containerRef}
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * cardWidth}%)` }}
            >
              {coldBeverages.map((beverage, idx) => (
                <div
                  key={idx}
                  className="shrink-0 px-3"
                  style={{ width: `${cardWidth}%` }}
                >
                  <BeverageCard
                    name={beverage.name}
                    price={beverage.price}
                    description={beverage.description}
                    image={beverage.image}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Next Button */}
          {currentIndex < maxIndex && (
            <button
              onClick={handleNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all -mr-4"
              aria-label="Next"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>

        {/* Optional: Dots indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all ${
                currentIndex === idx ? 'w-6 bg-amber-600' : 'w-2 bg-amber-300'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ColdBeverages;
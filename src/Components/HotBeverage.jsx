import React from 'react';
import BeverageCard from './BeverageCard';

// Import your beverage images (adjust paths as needed)
import greenTeaImg from '../Images/green-tea.jpg';
import sugarFreeChaiImg from '../Images/sugar-free-chai.jpg';
import ghudChaiImg from '../Images/gud-chai.jpg';
import coffeeImg from '../Images/coffee.jpg';
import kulhadChaiImg from '../Images/kulhad-masala-chai.jpg';

const HotBeverages = () => {
  const hotBeverages = [
    {
      name: 'Rose Tea',
      price: 20,
      description: 'Fragrant floral infusion',
      image: 'https://cdn.phototourl.com/free/2026-06-09-b6435fa1-5f68-49f0-afca-ce7e7a753f93.jpg',
    },
    {
      name: 'Chocolate Tea',
      price: 20,
      description: 'Rich cocoa blend',
      image: 'https://www.chaiamrittulya.com/img/chocolate-tea.jpg',
    },
    {
      name: 'Green Tea',
      price: 20,
      description: 'Fresh & antioxidant rich',
      image: greenTeaImg,
    },
    {
      name: 'Sugar Free Chai',
      price: 20,
      description: 'Guilt-free indulgence',
      image: sugarFreeChaiImg,
    },
    {
      name: 'Ghud Chai',
      price: 20,
      description: 'Traditional herbal blend',
      image: ghudChaiImg,
    },
    {
      name: 'Coffee',
      price: 20,
      description: 'Bold & aromatic',
      image: coffeeImg,
    },
    {
    name: 'Kulhad Chai',
    price: 20,
    description: 'Authentic clay cup chai',
    image: kulhadChaiImg,
    },
    {
      name: 'Tulsi Tea',
      price: 20,
      description: 'Holy basil infusion',
      image: 'https://www.chaiamrittulya.com/img/tulsi-tea.jpg',
    },
    {
      name: 'Black Tea',
      price: 20,
      description: 'Classic strong brew',
      image: 'https://www.chaiamrittulya.com/img/black-tea.jpg',
    },
    {
      name: 'Badam Kesar Milk',
      price: 30,
      description: 'Almond saffron milk',
      image: 'https://cdn.phototourl.com/free/2026-06-09-9799ee5c-6de8-4717-9c89-12e5fe8db8ee.jpg'
    }
  ];

  return (
    <section className="py-16 px-4 md:px-8 bg-white">
      <div className="container mx-auto max-w-6xl">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-amber-800 text-center mb-2 font-['Playfair_Display',serif]">
          Hot Beverages <span className="text-amber-600">(गर्म पेय)</span>
        </h2>
        {/* Divider line */}
        <div className="w-24 h-1 bg-amber-500 mx-auto my-4 rounded-full"></div>
        {/* Paragraph */}
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12 leading-relaxed">
          Our Hot Beverages collection brings you a warm, soothing experience with every sip. 
          Crafted to energize your mornings, brighten your evenings, or accompany your moments 
          of relaxation, our selection features timeless classics as well as flavorful modern blends.
        </p>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hotBeverages.map((beverage, index) => (
            <BeverageCard
              key={index}
              name={beverage.name}
              price={beverage.price}
              description={beverage.description}
              image={beverage.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HotBeverages;
import React from 'react';
import greenTeaImg from '../Images/green-tea.jpg';
import gudChaiImg from '../Images/gud-chai.jpg';
import coffeeImg from '../Images/coffee.jpg';
import sugarFreeChaiImg from '../Images/sugar-free-chai.jpg';
const WelcomeAbout = () => {
  // Replace these with your actual tea image paths
  const teaImages = [
    { id: 1, src:  greenTeaImg, alt: 'Masala Chai' },
    { id: 2, src: gudChaiImg, alt: 'Green Tea' },
    { id: 3, src: coffeeImg, alt: 'Kadak Chai' },
    { id: 4, src: sugarFreeChaiImg, alt: 'Herbal Tea' },
  ];

  return (
    <section className="py-16 px-4 md:px-8 bg-white">
      <div className="container mx-auto max-w-5xl">
        {/* Main Heading */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-amber-800 text-center mb-6 font-['Playfair_Display',serif]">
          Welcome to Chai Amrittulya
        </h2>

        {/* First paragraph - bolded brand name */}
        <div className="text-center mb-8">
          <p className="text-gray-700 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
            At <span className="font-bold text-amber-700">Chai Amrittulya</span>, tea is more than a drink – 
            it's a moment of peace, a connection to tradition, and a daily ritual we cherish. 
            Every cup is brewed with love and the finest ingredients.
          </p>
        </div>

        {/* Second paragraph - user will replace with their own lorem */}
        <div className="text-center mb-10">
          <p className="text-gray-600 text-base leading-relaxed max-w-3xl mx-auto">
            Our tea masters work directly with small farms and trusted growers around the world to bring yo
            premium leaves and organic ingredients.Every blend is crafted in small batches to preserve 
            freshness ,flavor, and aroma.
          </p>
        </div>

        {/* Subheading */}
        <h3 className="text-2xl md:text-3xl font-semibold text-amber-800 text-center mb-4 font-['Playfair_Display',serif]">
          Where every cup tells a story
        </h3>

        {/* Third paragraph - user will replace */}
        <div className="text-center mb-12">
          <p className="text-gray-600 text-base leading-relaxed max-w-3xl mx-auto">
           Step inside and discover a world of handcrafted blends, ethically sourced leaves, and the calming ritual of tea. Whether you're a seasoned tea lover or just beginning your journey, we’re here to make every sip unforgettable.
          </p>
        </div>

        {/* Horizontal row of 4 tea images */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
          {teaImages.map((img) => (
            <div key={img.id} className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-40 sm:h-48 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WelcomeAbout;
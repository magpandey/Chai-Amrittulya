import React from 'react';
import { Link } from 'react-router-dom';
// Replace with your actual image path (600x450 recommended)
import welcomeImage from '../Images/welcome-right.jpg'; 

const WelcomeBakery = () => {
  return (
    <section className="py-16 px-4 md:px-8 bg-linear-to-b from-amber-50 to-white">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* Left Column: Text Content */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-amber-800 mb-4 font-['Playfair_Display',serif]">
              Welcome to <br className="hidden sm:block" />
              Chai Amrittulya
            </h2>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4">
              At <span className="font-semibold text-amber-700">Chai Amrittulya</span>, tea is more than a drink—it’s a moment of peace, 
              a connection, a tradition. We began with a simple belief: everyone deserves access to high-quality, 
              sustainably sourced tea.
            </p>
            <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-8">
              Our tea masters work directly with small farms and trusted growers around the world to bring you premium 
              leaves and organic ingredients. Every blend is crafted in small batches to preserve freshness, flavor, and aroma.
            </p>
            <Link to="/about">
              <button className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-8 rounded-full transition duration-300 shadow-md hover:shadow-lg">
                Know more about us
              </button>
            </Link>
          </div>

          {/* Right Column: Image */}
          <div className="flex-1">
            <div className="rounded-2xl overflow-hidden shadow-xl transform transition duration-300 hover:scale-105">
              <img
                src={welcomeImage}
                alt="Chai Amrittulya tea house"
                className="w-full h-auto object-cover"
                style={{ aspectRatio: '600/450' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeBakery;
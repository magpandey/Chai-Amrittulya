import React from 'react';

const FranchiseHero = () => {
  return (
    <section className="relative w-full bg-linear-to-br from-amber-50 via-orange-50 to-rose-50 py-20 md:py-32 lg:py-40">
      {/* Optional subtle pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/paper-fibers.png')" }}></div>
      
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-amber-800 mb-4 font-['Playfair_Display',serif]">
          Apply for Franchise
        </h1>
        <div className="flex items-center justify-center gap-2 text-amber-700 text-sm sm:text-base">
          <span className="hover:text-amber-900 transition">Home</span>
          <span className="text-amber-400">›</span>
          <span className="font-medium text-amber-900">Apply for Franchise</span>
        </div>
      </div>
    </section>
  );
};

export default FranchiseHero;
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// Left side images for each slide
import teaBusinessImg1 from '../Images/tea-home.png';
import teaBusinessImg2 from '../Images/tea-home.png';
import teaBusinessImg3 from '../Images/tea-home.png';

const slideBadges = ['✨ Premium Supply', '🎉 Event Hosting', '📦 Corporate Gifting'];

const SubPromo = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);
  const pauseTimeoutRef = useRef(null);

  const slides = [
    { id: 1, image: teaBusinessImg1, alt: 'Tea supply for business', badge: slideBadges[0] },
    { id: 2, image: teaBusinessImg2, alt: 'Catering and events', badge: slideBadges[1] },
    { id: 3, image: teaBusinessImg3, alt: 'Corporate tea packages', badge: slideBadges[2] },
  ];

  const startAutoSlide = () => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 2000);
  };

  const stopAutoSlide = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
  };

  const handleMouseEnter = () => stopAutoSlide();
  const handleMouseLeave = () => {
    pauseTimeoutRef.current = setTimeout(() => startAutoSlide(), 300);
  };

  useEffect(() => {
    startAutoSlide();
    return () => {
      stopAutoSlide();
      if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat py-16 px-4 md:px-8 overflow-hidden"
      style={{
        backgroundImage: `url('https://img.magnific.com/free-photo/wet-vietnam-mountain-flow-stream-rural_1417-1357.jpg?semt=ais_hybrid&w=740&q=80')`,
      }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>

      <div className="relative z-10 container mx-auto max-w-6xl">
        <div className="relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {slides.map((slide) => (
                <div key={slide.id} className="w-full shrink-0">
                  <div className="flex flex-col md:flex-row items-stretch gap-8 md:gap-12 p-6 md:p-10">
                    {/* Left side image */}
                    <div className="w-full md:w-1/2">
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-lg"
                      />
                    </div>

                    {/* Vertical divider */}
                    <div className="hidden md:block w-px bg-white/30 self-stretch"></div>

                    {/* Right side content */}
                    <div className="w-full md:w-1/2 text-center md:text-left flex flex-col justify-center">
                      <div className="inline-block self-center md:self-start bg-amber-500/20 backdrop-blur-sm text-amber-100 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-amber-400/30">
                        {slide.badge}
                      </div>
                      <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 font-['Playfair_Display',serif] drop-shadow-md">
                        Bring Our Tea to Your Business
                      </h3>
                      <p className="text-gray-100 text-base md:text-lg mb-6 leading-relaxed drop-shadow-sm">
                        We proudly supply cafes, restaurants, boutiques, and wellness studios
                        with premium teas and custom blends. Hosting an event? We offer
                        tea bars, gift boxes, workshops, and corporate packages.
                      </p>
                      <Link to="/gallery" className="self-center md:self-start">
                        <button className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2.5 px-8 rounded-full transition duration-300 shadow-lg">
                          View Details
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {slides.map((_, dotIndex) => (
              <div
                key={dotIndex}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === dotIndex ? 'w-6 bg-amber-400' : 'w-2 bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubPromo;
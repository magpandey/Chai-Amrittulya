import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
//eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

import slider1 from '../Images/slider-1.jpg';
import slider1Mobile from '../Images/slider-1-mobile.png';

const Hero = () => {
  const navigate = useNavigate();

  const [displayText, setDisplayText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  const fullText =
    "Whether you crave a bold morning brew or a soothing evening infusion, our collection offers a blend for every mood.";

  const typingSpeed = 50;
  const pauseBetweenCycles = 1500;
  const repeatCount = 3;

  useEffect(() => {
    let currentCycle = 0;
    let currentIndex = 0;
    let timer;

    const typeNextChar = () => {
      if (currentIndex < fullText.length) {
        setDisplayText(fullText.substring(0, currentIndex + 1));
        currentIndex++;
        timer = setTimeout(typeNextChar, typingSpeed);
      } else {
        currentCycle++;

        if (currentCycle < repeatCount) {
          timer = setTimeout(() => {
            setDisplayText('');
            currentIndex = 0;
            timer = setTimeout(typeNextChar, typingSpeed);
          }, pauseBetweenCycles);
        } else {
          setIsTypingComplete(true);
          setShowCursor(false);
        }
      }
    };

    timer = setTimeout(typeNextChar, 300);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isTypingComplete) {
      const cursorInterval = setInterval(() => {
        setShowCursor((prev) => !prev);
      }, 500);

      return () => clearInterval(cursorInterval);
    }
  }, [isTypingComplete]);

  const handleExploreClick = () => {
    navigate('/franchise');
  };

  return (
    <section className="relative min-h-[75vh] md:min-h-screen w-full flex items-center overflow-hidden">

      {/* Desktop Hero Image */}
      <motion.img
        src={slider1}
        alt="Hero Background"
        className="
          hidden
          md:block
          absolute
          inset-0
          w-full
          h-full
          object-cover
        "
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{
          duration: 20,
          ease: 'linear',
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      />

      {/* Mobile Hero Image */}
      <motion.img
        src={slider1Mobile}
        alt="Hero Background Mobile"
        className="
          block
          md:hidden
          absolute
          inset-0
          w-full
          h-full
          object-cover
        "
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{
          duration: 20,
          ease: 'linear',
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 md:px-12 lg:px-20 w-full">
        <motion.div
          className="
            max-w-2xl
            text-center
            md:text-left
            mx-auto
            md:mx-0
          "
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-red-500 mb-4">
            Welcome to
            <br />
            Chai Amrittulya
          </h1>

          <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-amber-400 mb-4">
            हर घूट में अमृत का स्वाद
          </p>

          <p className="text-base sm:text-lg md:text-xl text-grey-400 italic leading-relaxed mb-8">
            {displayText}

            {showCursor && !isTypingComplete && (
              <span className="inline-block w-\[2px]\ h-5 bg-white ml-1 animate-pulse"></span>
            )}
          </p>

          <div className="flex justify-center md:justify-start">
            <button
              onClick={handleExploreClick}
              className="
                bg-amber-600
                hover:bg-amber-700
                text-white
                font-semibold
                py-3
                px-8
                rounded-full
                transition-all
                duration-300
                shadow-lg
                hover:scale-105
              "
            >
              Apply for Franchise
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
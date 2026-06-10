import React from 'react';
import { Link } from 'react-router-dom';
//eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

// Replace this URL with your actual founder image URL
const founderImageUrl = 'https://cdn.phototourl.com/free/2026-06-09-dec66d1c-6b58-4901-8df7-d7a819453a7e.jpg';

const TestimonialBrief = () => {
  return (
    <div className="py-16 px-4 md:px-8 bg-white">
      <div className="container mx-auto max-w-5xl">
        {/* Founder Section (no animation – static) */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <img
              src={founderImageUrl}
              alt="Founder - Chandra Sekhar Singh"
              className="w-40 h-40 md:w-56 md:h-56 rounded-full object-cover shadow-lg border-4 border-amber-200"
            />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-amber-800 mb-4 font-['Playfair_Display',serif]">
            Founder of Chai Amrittulya
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
            Mr. Chandra Sekhar Singh is the visionary behind Chai Amrittulya, a brand that has redefined the tea experience. With a passion for quality and a commitment to excellence, he has created a unique blend of flavors that has captivated tea lovers across the nation. His dedication to sourcing the finest ingredients and his innovative approach to tea-making have made Chai Amrittulya a beloved name in the industry.
            
          </p>
        </div>

        {/* Franchise Consult Card with Fade‑In‑Left Animation */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="bg-linear-to-r from-amber-700 to-amber-800 rounded-2xl shadow-xl p-8 md:p-12 text-center"
        >
          <h3 className="text-2xl md:text-4xl font-bold text-white mb-4 font-['Playfair_Display',serif]">
            Apply for Free Franchise Consult
          </h3>
          <p className="text-amber-100 text-base md:text-lg mb-6 max-w-2xl mx-auto">
            Take the first step toward owning your own Chai Amrittulya outlet. Get expert guidance and support.
          </p>
          <Link to="/franchise">
            <button className="shine-button bg-white text-amber-800 font-semibold py-3 px-8 rounded-full transition duration-300 shadow-md text-base md:text-lg relative overflow-hidden">
              Apply Now →
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default TestimonialBrief;
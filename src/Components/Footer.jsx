import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaWhatsapp, FaEnvelope, FaFacebook, FaInstagram, FaTwitter, FaEnvelope as FaEmail } from 'react-icons/fa';
import logo from '../Images/logo.png'; // adjust path if needed

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4 md:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left Column */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">About Us</h3>
            <p className="text-sm leading-relaxed mb-6">
              Chai Amrutalya is dedicated to bringing you the finest teas and beverages,
              crafted with love and tradition. Whether you need a morning boost or an
              evening calm, we have the perfect blend for you.
            </p>

            <h3 className="text-xl font-semibold text-white mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt size={32} className="text-amber-500" />
                <span className="text-sm">Branch Delhi: 94B,AG1 Block,Vikaspuri,New Delhi,Delhi,110018</span>
                <span className="text-sm">Branch Ranchi:Plot No. 904,Village-Kedal,Post-Neori Vikash,Dist Ranchi(Jharkhand)-835217</span>
              </div>
              <div className="flex items-center gap-3">
                <FaWhatsapp className="text-amber-500" />
                <span className="text-sm">+91 9905273242</span>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-amber-500" />
                <span className="text-sm">business.chaiamrittulya@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4 border-b-2 border-amber-500 inline-block">
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-2 mt-4 mb-8">
              <Link to="/" className="text-sm hover:text-amber-400 transition">Home</Link>
              <Link to="/about" className="text-sm hover:text-amber-400 transition">About Us</Link>
              <Link to="/testimonials" className="text-sm hover:text-amber-400 transition">Menu</Link>
              <Link to="/contact" className="text-sm hover:text-amber-400 transition">Franchise</Link>
              <Link to="/gallery" className="text-sm hover:text-amber-400 transition">Gallery</Link>
            </div>

            {/* Logo */}
            <div className="flex justify-center md:justify-start mb-4">
              <img src={logo} alt="Chai Amrutalya" className="h-16 w-auto" />
            </div>

            {/* Social Icons */}
            <div className="flex justify-center md:justify-start gap-5">
              <a href="https://facebook.com/profile.php?id=61590542366444" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition">
                <FaFacebook size={22} />
              </a>
              <a href="https://instagram.com/chaiamrittulya" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition">
                <FaInstagram size={22} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition">
                <FaTwitter size={22} />
              </a>
              <a href="mailto:business.chaiamrittulya@gmail.com" className="text-gray-400 hover:text-amber-400 transition">
                <FaEmail size={22} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Chai Amrutalya. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
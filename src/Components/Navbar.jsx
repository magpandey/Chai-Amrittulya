import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import logo from '../Images/logo.png'; // adjust path if needed

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-white shadow-md py-4 px-4 md:px-8">
      <div className="flex justify-between items-center">
        {/* Logo + Brand Name */}
        <Link to="/" className="flex items-center gap-3" onClick={closeMenu}>
          <img src={logo} alt="Chai Amrutalya" className="h-12 w-auto" />
         
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex space-x-6 md:space-x-8">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `pb-1 text-gray-700 font-medium transition-all duration-200 hover:text-amber-600 hover:border-b-2 hover:border-amber-500 ${
                  isActive ? 'text-amber-600 border-b-2 border-amber-500' : 'border-b-2 border-transparent'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Mobile Hamburger Icon */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-gray-700 focus:outline-none">
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-gray-100 flex flex-col space-y-3">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                `block py-2 px-2 text-gray-700 font-medium hover:text-amber-600 hover:bg-amber-50 rounded transition-colors ${
                  isActive ? 'text-amber-600 bg-amber-50' : ''
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
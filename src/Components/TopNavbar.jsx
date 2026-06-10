import React from 'react';
import { FaWhatsapp, FaInstagram, FaEnvelope as FaEmail, FaFacebook, FaEnvelope } from 'react-icons/fa';

const TopNavbar = () => {
  const whatsappNumber = '+91 9905273242';
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}`;
  const instagramLink = 'https://www.instagram.com/chaiamrittulya';
  const emailLink = 'mailto:business.chaiamrittulya@gmail.com';
  const facebookLink = 'https://facebook.com/profile.php?id=61590542366444';

  return (
    <div className="bg-blue-600 text-white py-2 px-4 md:px-8 flex justify-between items-center text-sm">
      <div>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-gray-200 transition-colors"
        >
          <FaWhatsapp size={18} />
          <span>{whatsappNumber}</span>
        </a>
      </div>
      <div className="flex items-center gap-4">
        <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="hover:text-gray-200 transition-colors" aria-label="Instagram">
          <FaInstagram size={20} />
        </a>
        <a href={emailLink} target="_blank" rel="noopener noreferrer" className="hover:text-gray-200 transition-colors" aria-label="Email">
          <FaEnvelope size={20} />
        </a>
        <a href={facebookLink} target="_blank" rel="noopener noreferrer" className="hover:text-gray-200 transition-colors" aria-label="Facebook">
          <FaFacebook size={20} />
        </a>
      </div>
    </div>
  );
};

export default TopNavbar;
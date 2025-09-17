import React from "react";
import { FaFacebook, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="flex flex-wrap justify-center md:justify-between items-center py-4 bg-gradient-to-r from-pink-700 to-blue-700 border-t-2 border-white text-white">
      <div className="w-full md:w-auto px-4 mx-8 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Logo */}
        <a 
          href="/" 
          className="text-2xl font-bold tracking-wide hover:text-yellow-300 transition-colors duration-300"
        >
          Manik
        </a>

        {/* Copyright */}
        <span className="text-sm md:text-base font-medium text-gray-200">
          © 2025 Manik, Inc. All rights reserved.
        </span>

        {/* Social Icons */}
        <div className="flex gap-6">
          <a 
            href="/" 
            className="hover:text-yellow-300 transition-transform transform hover:scale-125"
          >
            <FaFacebook className="h-6 w-6" />
          </a>
          <a 
            href="/" 
            className="hover:text-yellow-300 transition-transform transform hover:scale-125"
          >
            <FaInstagram className="h-6 w-6" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

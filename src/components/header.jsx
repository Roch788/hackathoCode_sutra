import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 text-gray-900 shadow-sm border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 md:py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="logo flex items-center gap-2 min-w-max">
            <div className="text-2xl md:text-3xl font-bold">💉</div>
            <div>
              <h1 className="text-base md:text-lg font-bold tracking-tight text-gray-900">MediSync</h1>
            </div>
          </div>

          {/* Desktop Navigation - Center */}
          <nav className="hidden md:flex flex-1 justify-center">
            <ul className="flex gap-6 list-none m-0 p-0">
              <li>
                <a 
                  href="#home" 
                  className="text-gray-700 text-sm font-medium hover:text-blue-600 transition-colors duration-300 py-2"
                >
                  Home
                </a>
              </li>
              <li>
                <a 
                  href="#doctors" 
                  className="text-gray-700 text-sm font-medium hover:text-blue-600 transition-colors duration-300 py-2"
                >
                  Find Doctor
                </a>
              </li>
              <li>
                <a 
                  href="#medicine" 
                  className="text-gray-700 text-sm font-medium hover:text-blue-600 transition-colors duration-300 py-2"
                >
                  Find Medicine
                </a>
              </li>
              <li>
                <a 
                  href="#help" 
                  className="text-gray-700 text-sm font-medium hover:text-blue-600 transition-colors duration-300 py-2"
                >
                  Get Help
                </a>
              </li>
              <li>
                <a 
                  href="#features" 
                  className="text-gray-700 text-sm font-medium hover:text-blue-600 transition-colors duration-300 py-2"
                >
                  Features
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  className="text-gray-700 text-sm font-medium hover:text-blue-600 transition-colors duration-300 py-2"
                >
                  Contact
                </a>
              </li>
              <li>
                <a 
                  href="#faq" 
                  className="text-gray-700 text-sm font-medium hover:text-blue-600 transition-colors duration-300 py-2"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="#login" 
              className="text-gray-700 text-sm font-medium hover:text-blue-600 transition-colors duration-300"
            >
              Login
            </a>
            <a 
              href="#register" 
              className="text-gray-700 text-sm font-medium hover:text-blue-600 transition-colors duration-300 px-4 py-2 border border-gray-300 rounded-lg hover:border-blue-600"
            >
              Register
            </a>
            <button 
              className="px-6 py-2.5 rounded-lg font-semibold text-sm bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Emergency Call
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/20">
            <nav className="flex flex-col gap-2">
              <a href="#home" className="px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-lg transition-colors">Home</a>
              <a href="#doctors" className="px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-lg transition-colors">Find Doctor</a>
              <a href="#medicine" className="px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-lg transition-colors">Find Medicine</a>
              <a href="#help" className="px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-lg transition-colors">Get Help</a>
              <a href="#features" className="px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-lg transition-colors">Features</a>
              <a href="#contact" className="px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-lg transition-colors">Contact</a>
              <a href="#faq" className="px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-lg transition-colors">FAQ</a>
              <div className="border-t border-white/20 pt-2 mt-2 space-y-2">
                <a href="#login" className="block px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-lg transition-colors">Login</a>
                <a href="#register" className="block px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:border-blue-600 transition-colors">Register</a>
                <button className="w-full px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors">
                  Emergency Call
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;

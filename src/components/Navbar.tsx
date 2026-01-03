import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calculator, Facebook, Twitter, Linkedin, Instagram, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [aboutDropdown, setAboutDropdown] = useState(false);
  const [newsDropdown, setNewsDropdown] = useState(false);
  const [aboutTimeout, setAboutTimeout] = useState<NodeJS.Timeout | null>(null);
  const [newsTimeout, setNewsTimeout] = useState<NodeJS.Timeout | null>(null);
  const location = useLocation();

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleAboutMouseEnter = () => {
    if (aboutTimeout) clearTimeout(aboutTimeout);
    setAboutDropdown(true);
  };
  
  const handleAboutMouseLeave = () => {
    const timeout = setTimeout(() => setAboutDropdown(false), 300);
    setAboutTimeout(timeout);
  };
  
  const handleNewsMouseEnter = () => {
    if (newsTimeout) clearTimeout(newsTimeout);
    setNewsDropdown(true);
  };
  
  const handleNewsMouseLeave = () => {
    const timeout = setTimeout(() => setNewsDropdown(false), 300);
    setNewsTimeout(timeout);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex flex-col items-start">
              <div className="flex items-center space-x-2">
                <Calculator className="h-8 w-8 text-blue-900" />
                <span className="font-bold text-lg sm:text-xl text-blue-900">
                  Dem CPS Financial Consultancy
                </span>
              </div>
              <div className="flex items-center space-x-2 mt-1 ml-10">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="text-gray-400 hover:text-blue-900 transition-colors duration-200"
                    aria-label={social.label}
                  >
                    <social.icon size={16} />
                  </a>
                ))}
              </div>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                isActive('/') ? 'text-teal-600 bg-teal-50' : 'text-gray-700 hover:text-blue-900 hover:bg-gray-50'
              }`}
            >
              Home
            </Link>

            {/* About Us Dropdown */}
            <div 
              className="relative"
              onMouseEnter={handleAboutMouseEnter}
              onMouseLeave={handleAboutMouseLeave}
            >
              <button
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center space-x-1 ${
                  isActive('/about') || isActive('/governance') || isActive('/services') || isActive('/team')
                    ? 'text-teal-600 bg-teal-50'
                    : 'text-gray-700 hover:text-blue-900 hover:bg-gray-50'
                }`}
              >
                <span>About Us</span>
                <ChevronDown size={16} />
              </button>
              
              {aboutDropdown && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                  <Link
                    to="/about"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-900"
                    onClick={() => setAboutDropdown(false)}
                  >
                    Who We Are
                  </Link>
                  <Link
                    to="/governance"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-900"
                    onClick={() => setAboutDropdown(false)}
                  >
                    Governance
                  </Link>
                  <Link
                    to="/services"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-900"
                    onClick={() => setAboutDropdown(false)}
                  >
                    Services
                  </Link>
                  <Link
                    to="/team"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-900"
                    onClick={() => setAboutDropdown(false)}
                  >
                    Team
                  </Link>
                </div>
              )}
            </div>

            {/* News & Events Dropdown */}
            <div 
              className="relative"
              onMouseEnter={handleNewsMouseEnter}
              onMouseLeave={handleNewsMouseLeave}
            >
              <button
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center space-x-1 ${
                  isActive('/news') || isActive('/events') || isActive('/vacancies')
                    ? 'text-teal-600 bg-teal-50'
                    : 'text-gray-700 hover:text-blue-900 hover:bg-gray-50'
                }`}
              >
                <span>News & Events</span>
                <ChevronDown size={16} />
              </button>
              
              {newsDropdown && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                  <Link
                    to="/news"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-900"
                    onClick={() => setNewsDropdown(false)}
                  >
                    News & Articles
                  </Link>
                  <Link
                    to="/events"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-900"
                    onClick={() => setNewsDropdown(false)}
                  >
                    Events
                  </Link>
                  <Link
                    to="/vacancies"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-900"
                    onClick={() => setNewsDropdown(false)}
                  >
                    Vacancies
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/faq"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                isActive('/faq') ? 'text-teal-600 bg-teal-50' : 'text-gray-700 hover:text-blue-900 hover:bg-gray-50'
              }`}
            >
              FAQ
            </Link>

            <Link
              to="/contact"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                isActive('/contact') ? 'text-teal-600 bg-teal-50' : 'text-gray-700 hover:text-blue-900 hover:bg-gray-50'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-900 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                isActive('/') ? 'text-teal-600 bg-teal-50' : 'text-gray-700 hover:text-blue-900 hover:bg-gray-50'
              }`}
            >
              Home
            </Link>
            
            {/* About Us Mobile Section */}
            <div className="pl-3">
              <p className="text-gray-500 text-sm font-medium mb-2">About Us</p>
              <Link
                to="/about"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                  isActive('/about') ? 'text-teal-600 bg-teal-50' : 'text-gray-700 hover:text-blue-900 hover:bg-gray-50'
                }`}
              >
                Who We Are
              </Link>
              <Link
                to="/governance"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                  isActive('/governance') ? 'text-teal-600 bg-teal-50' : 'text-gray-700 hover:text-blue-900 hover:bg-gray-50'
                }`}
              >
                Governance
              </Link>
              <Link
                to="/services"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                  isActive('/services') ? 'text-teal-600 bg-teal-50' : 'text-gray-700 hover:text-blue-900 hover:bg-gray-50'
                }`}
              >
                Services
              </Link>
              <Link
                to="/team"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                  isActive('/team') ? 'text-teal-600 bg-teal-50' : 'text-gray-700 hover:text-blue-900 hover:bg-gray-50'
                }`}
              >
                Team
              </Link>
            </div>

            {/* News & Events Mobile Section */}
            <div className="pl-3">
              <p className="text-gray-500 text-sm font-medium mb-2">News & Events</p>
              <Link
                to="/news"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                  isActive('/news') ? 'text-teal-600 bg-teal-50' : 'text-gray-700 hover:text-blue-900 hover:bg-gray-50'
                }`}
              >
                News & Articles
              </Link>
              <Link
                to="/events"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                  isActive('/events') ? 'text-teal-600 bg-teal-50' : 'text-gray-700 hover:text-blue-900 hover:bg-gray-50'
                }`}
              >
                Events
              </Link>
              <Link
                to="/vacancies"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                  isActive('/vacancies') ? 'text-teal-600 bg-teal-50' : 'text-gray-700 hover:text-blue-900 hover:bg-gray-50'
                }`}
              >
                Vacancies
              </Link>
            </div>

            <Link
              to="/faq"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                isActive('/faq') ? 'text-teal-600 bg-teal-50' : 'text-gray-700 hover:text-blue-900 hover:bg-gray-50'
              }`}
            >
              FAQ
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                isActive('/contact') ? 'text-teal-600 bg-teal-50' : 'text-gray-700 hover:text-blue-900 hover:bg-gray-50'
              }`}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
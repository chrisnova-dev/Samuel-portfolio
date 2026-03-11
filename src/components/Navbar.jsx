import React from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const handleContactClick = () => {
    navigate('/contact');
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    // { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-slate-950/80  backdrop-blur-md border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          

          <div className="flex-shrink-0 font-bold text-white text-xl tracking-tighter">
            CHI <span className="text-blue-600">BOY</span>
          </div>

          {/* Desktop Menu - Centered */}
          <div className="hidden md:flex flex-grow justify-center space-x-10">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.href} className="text-gray-300 hover:text-blue-500 transition-colors font-medium">
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <button onClick={handleContactClick} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-bold transition">
              Contact Me
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 focus:outline-none">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden border-b border-gray-900 animate-fadeIn">
          <div className="px-6 pt-2 pb-6 space-y-4 text-center">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="block text-xl text-gray-300 hover:text-blue-500 py-2">
                {link.name}
              </a>
            ))}
            <button onClick={handleContactClick} className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold">
              Contact Me
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
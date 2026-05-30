import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IconResolver } from './IconResolver';

interface HeaderProps {
  onQuoteClick: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onQuoteClick, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  const navItems = [
    { name: 'Home', sectionId: 'home' },
    { name: 'About Us', sectionId: 'what-we-do' },
    { name: 'Services', sectionId: 'what-we-do' },
    { name: 'Our Work', sectionId: 'recent-projects' },
    { name: 'Materials', sectionId: 'explore-materials' },
    { name: 'Blog', sectionId: 'testimonials' },
    { name: 'Contact', sectionId: 'contact' }
  ];

  const handleLinkClick = (name: string, sectionId: string) => {
    setActiveLink(name);
    onNavigate(sectionId);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F2EEE9]/90 backdrop-blur-md border-b border-[#D1CEC7] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => handleLinkClick('Home', 'home')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="relative flex items-center justify-center w-9 h-9 border border-[#1B3022]/20 bg-[#EAE6E1] group-hover:border-[#1B3022] transition-colors">
            {/* Elegant wavy wall icon */}
            <svg className="w-5 h-5 text-[#1B3022]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 12c4-2 6 2 10 0s3-3 6-1" strokeLinecap="round" />
              <path d="M4 16c4-2 6 2 10 0s3-3 6-1" strokeLinecap="round" />
              <path d="M4 8c4-2 6 2 10 0s3-3 6-1" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-lg leading-tight uppercase tracking-widest text-[#1B3022]">
              Wallspaces
            </span>
            <span className="text-[8px] font-sans tracking-[0.25em] uppercase text-[#1B3022]/60 font-medium">
              Wallpaper Design
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <div key={item.name} className="relative py-1">
              <button
                onClick={() => handleLinkClick(item.name, item.sectionId)}
                className={`text-[10px] font-sans uppercase tracking-[0.2em] font-medium transition-colors ${
                  activeLink === item.name 
                    ? 'text-[#1B3022] font-semibold' 
                    : 'text-[#1B3022]/70 hover:text-[#1B3022]'
                }`}
              >
                {item.name}
              </button>
              {activeLink === item.name && (
                <motion.div 
                  layoutId="activeUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#1B3022]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </div>
          ))}
        </nav>

        {/* CTA Button & Mobile Toggle */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onQuoteClick}
            className="hidden sm:flex items-center space-x-2 px-6 py-2.5 bg-[#1B3022] text-[#F2EEE9] text-xs font-sans uppercase tracking-widest hover:bg-[#5A6E5F] transition-all duration-200"
          >
            <span>Book Consultation</span>
          </button>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center justify-center p-2 hover:bg-[#EAE6E1] text-[#1B3022] transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            <div className="w-5 h-4 flex flex-col justify-between items-center relative">
              <span className={`w-5 h-0.5 bg-[#1B3022] transition-transform duration-300 origin-center ${isOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <span className={`w-5 h-0.5 bg-[#1B3022] transition-opacity duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`w-5 h-0.5 bg-[#1B3022] transition-transform duration-300 origin-center ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-[#F2EEE9] border-t border-[#D1CEC7] overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleLinkClick(item.name, item.sectionId)}
                  className={`block w-full text-left py-2 text-xs font-sans uppercase tracking-[0.2em] font-medium transition-colors ${
                    activeLink === item.name ? 'text-[#1B3022] font-bold border-l-2 border-[#1B3022] pl-2' : 'text-[#1B3022]/80 hover:text-[#1B3022] pl-2'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <div className="pt-4 border-t border-[#D1CEC7]">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onQuoteClick();
                  }}
                  className="w-full flex items-center justify-center py-3 bg-[#1B3022] text-[#F2EEE9] text-xs font-sans uppercase tracking-widest hover:bg-[#5A6E5F]"
                >
                  <span>Book Consultation</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

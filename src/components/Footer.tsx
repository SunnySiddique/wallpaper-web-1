import React from 'react';
import { IconResolver } from './IconResolver';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (sectionId: string) => {
    onNavigate(sectionId);
  };

  return (
    <footer className="bg-[#1B3022] text-[#F2EEE9] px-6 pt-16 pb-8 border-t border-beige-dark relative z-10 text-left">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Upper Column rows */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: Brand details */}
          <div className="space-y-4 col-span-1 md:col-span-1">
            <div className="flex items-center space-x-3 group">
              <div className="flex items-center justify-center w-8 h-8 rounded-none border border-white/10 bg-white/5 text-[#5A6E5F]">
                <svg className="w-4 h-4 text-[#5A6E5F]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 12c4-2 6 2 10 0s3-3 6-1" strokeLinecap="round" />
                  <path d="M4 16c4-2 6 2 10 0s3-3 6-1" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-bold text-sm tracking-[0.2em] text-white uppercase">
                  Wallspaces
                </span>
                <span className="text-[8px] font-sans tracking-[0.25em] uppercase text-[#5A6E5F] font-semibold">
                  Wallpaper Design
                </span>
              </div>
            </div>
            <p className="text-xs text-[#FAF6F0]/70 leading-relaxed font-light font-sans max-w-sm">
              We create interactive, customized wallpaper designs for luxury hotels, homes, and contemporary corporate environments globally.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#5A6E5F] italic">
              Navigate
            </h4>
            <ul className="space-y-2 text-xs font-light font-sans">
              {['Home', 'What-we-do', 'Recent-projects', 'Explore-materials', 'Testimonials', 'Contact'].map((section) => (
                <li key={section}>
                  <button
                    onClick={() => handleLinkClick(section.toLowerCase())}
                    className="hover:text-[#5A6E5F] underline underline-offset-4 decoration-white/20 transition-all duration-200 cursor-pointer capitalize text-[#F2EEE9]/80"
                  >
                    {section.replace('-', ' ')}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact details (Direct matches to reference layout!) */}
          <div className="space-y-4 col-span-1 md:col-span-2">
            <h4 className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#5A6E5F] italic">
              Contact Details
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans font-light">
              <div className="flex items-center space-x-3 text-[#F2EEE9]/80">
                <div className="text-[#5A6E5F]">
                  <IconResolver name="phone" size={13} />
                </div>
                <span>+91 98765 43210</span>
              </div>

              <div className="flex items-center space-x-3 text-[#F2EEE9]/80">
                <div className="text-[#5A6E5F]">
                  <IconResolver name="mail" size={13} />
                </div>
                <span>hello@wallspaces.com</span>
              </div>

              <div className="flex items-center space-x-3 text-[#F2EEE9]/80">
                <div className="text-[#5A6E5F]">
                  <IconResolver name="mappin" size={13} />
                </div>
                <span>Mumbai, Maharashtra, India</span>
              </div>

              <div className="flex items-center space-x-3 text-[#F2EEE9]/80">
                <div className="text-[#5A6E5F]">
                  <IconResolver name="globe" size={13} />
                </div>
                <span>www.wallspaces.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Lower Row: Copyrights and Social networks */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-luxury-beige/50 font-sans font-light">
          <div>
            <span>&copy; {currentYear} Wallspaces Wallpaper Design. All Rights Reserved.</span>
          </div>

          {/* Social icons row - flat style */}
          <div className="flex items-center space-x-4">
            <span className="text-[9px] tracking-widest uppercase text-white/30 mr-2 font-sans font-medium">Follow Us</span>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 rounded-none bg-white/5 hover:bg-white hover:text-[#1B3022] border border-white/10 text-[#5A6E5F] transition-colors"
              aria-label="Instagram"
            >
              <IconResolver name="instagram" size={13} />
            </a>
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 rounded-none bg-white/5 hover:bg-white hover:text-[#1B3022] border border-white/10 text-[#5A6E5F] transition-colors"
              aria-label="Facebook"
            >
              <IconResolver name="facebook" size={13} />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 rounded-none bg-white/5 hover:bg-[#FAF6F0] hover:text-[#1B3022] border border-white/10 text-[#5A6E5F] transition-colors"
              aria-label="LinkedIn"
            >
              <IconResolver name="linkedin" size={13} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

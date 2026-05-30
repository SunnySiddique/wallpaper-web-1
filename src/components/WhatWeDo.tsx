import React from 'react';
import { motion } from 'motion/react';
import { SERVICE_CARDS, SERVICE_FEATURES } from '../data';
import { IconResolver } from './IconResolver';

interface WhatWeDoProps {
  onAllServicesClick: () => void;
  onCardClick: (cardId: string) => void;
}

export const WhatWeDo: React.FC<WhatWeDoProps> = ({ onAllServicesClick, onCardClick }) => {
  return (
    <section id="what-we-do" className="relative py-20 bg-luxury-beige border-b border-beige-dark">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Section Header Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column (Details & Features Badge Grid) - spans 4 cols */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-forest-green/70">
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] font-medium">What We Do</span>
                <span className="w-8 h-[1px] bg-forest-green/30" />
              </div>
              <h2 className="text-4xl font-serif font-light tracking-tight text-forest-green leading-[1.0]">
                We Design Walls <br />
                <span className="italic text-forest-light font-serif">You'll Love.</span>
              </h2>
              <p className="text-sm text-forest-green/80 font-sans font-light leading-relaxed">
                From luxury residences to commercial showrooms, we curate wallpaper visual arts and tactile palettes that harmonize with architectural proportions.
              </p>
            </div>

            {/* Action pill button */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={onAllServicesClick}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-forest-green text-luxury-beige text-xs font-sans uppercase tracking-[0.2em] hover:bg-forest-light transition-colors cursor-pointer"
            >
              <span>View All Services</span>
              <IconResolver name="arrowright" size={12} className="transform group-hover:translate-x-1 duration-200" />
            </motion.button>

            {/* Capability features row-grid with sharp thin separators */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6 pt-8 border-t border-beige-dark">
              {SERVICE_FEATURES.map((feature) => (
                <div key={feature.id} className="flex gap-3 text-left">
                  <div className="flex-shrink-0 mt-0.5 flex items-center justify-center w-5 h-5 border border-beige-dark bg-white/40 text-forest-green">
                    <IconResolver name={feature.iconName} size={11} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold font-sans uppercase tracking-wider text-forest-green">
                      {feature.title}
                    </h4>
                    <p className="text-[11px] text-forest-green/70 leading-relaxed mt-1 font-light">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (3 Interactive Service Cards with sharp architectural frames) - spans 8 cols */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {SERVICE_CARDS.map((card, idx) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onClick={() => onCardClick(card.id)}
                  className="relative group cursor-pointer aspect-[3/4] overflow-hidden border border-beige-dark bg-white/50 p-2"
                >
                  <div className="relative w-full h-full overflow-hidden">
                    {/* Card Main Image */}
                    <img
                      src={card.imageUrl}
                      alt={card.title}
                      className="w-full h-full object-cover grayscale-[10%] brightness-[95%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    {/* Subtle vignette/gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1B3022]/90 via-[#1B3022]/30 to-transparent opacity-80 group-hover:opacity-85 transition-all" />

                    {/* Absolute icon top-left banner */}
                    <div className="absolute top-3 left-3 flex items-center justify-center w-8 h-8 border border-white/20 bg-[#1B3022]/80 backdrop-blur-sm text-[#F2EEE9] group-hover:bg-[#F2EEE9] group-hover:text-[#1B3022] transition-all">
                      <IconResolver name={card.iconName} size={14} />
                    </div>

                    {/* Absolute Bottom label metadata plate */}
                    <div className="absolute bottom-4 left-4 right-4 text-white select-none">
                      <span className="text-[9px] font-sans uppercase tracking-widest text-white/70 block">
                        {card.description}
                      </span>
                      <h3 className="text-base font-serif font-light italic mt-1 leading-tight text-white group-hover:text-[#F2EEE9]">
                        {card.title}
                      </h3>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

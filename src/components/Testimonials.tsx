import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS, PARTNER_LOGOS } from '../data';
import { IconResolver } from './IconResolver';

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto scroll testimonials every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="relative py-20 bg-luxury-beige border-b border-beige-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Grid: Testimonial left vs Stats preview box right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column (Interactive Testimonial Card Panel) - col-span-7 */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="space-y-3">
              <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-forest-green/60 block font-medium italic">
                Clients Love Us
              </span>
              {/* Elegant stylized quote mark */}
              <div className="text-forest-light font-serif text-5xl leading-[0.1] -translate-y-2">“</div>
            </div>

            {/* Fading Testimonial text block */}
            <div className="min-h-[160px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <p className="text-xl sm:text-2xl font-serif text-forest-green font-light italic leading-relaxed">
                    {current.quote}
                  </p>

                  {/* Author Profile block - sharp rectangular avatar */}
                  <div className="flex items-center space-x-4">
                    <img
                      src={current.avatarUrl}
                      alt={current.author}
                      className="w-12 h-12 rounded-none object-cover border border-beige-dark p-0.5 bg-white"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-xs font-semibold font-sans uppercase tracking-wider text-[#1B3022]">
                        {current.author}
                      </h4>
                      <p className="text-[10px] text-forest-green/65 uppercase tracking-wider mt-0.5">
                        {current.title}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Dot line slide indicator */}
              <div className="flex items-center space-x-2 pt-8">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-[2px] transition-all duration-300 ${
                      activeIndex === idx 
                        ? 'w-6 bg-forest-green' 
                        : 'w-2 bg-forest-green/20 hover:bg-forest-green/45'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (Luxury Stats banner with background room peek) - col-span-5 */}
          <div className="lg:col-span-5">
            <div className="relative bg-[#1B3022] rounded-none overflow-hidden p-8 md:p-10 text-[#F2EEE9] border border-beige-dark flex flex-col justify-between aspect-[16/12] sm:aspect-[4/3] lg:aspect-auto lg:h-[300px]">
              {/* Faint atmospheric background room illustration texture */}
              <div className="absolute inset-0 opacity-15">
                <img
                  src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=50"
                  alt="Atmospheric hotel showroom wall background"
                  className="w-full h-full object-cover mix-blend-luminosity filter blur-[1px]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-transparent" />
              </div>

              {/* Inside Statistics panel */}
              <div className="relative z-10 grid grid-cols-3 gap-2 h-full items-center divide-x divide-white/10 text-center">
                <div className="space-y-1">
                  <span className="text-2xl sm:text-3xl font-serif font-light text-white block">200+</span>
                  <span className="text-[9px] uppercase tracking-wider text-white/50 block font-sans">Happy Clients</span>
                </div>
                <div className="space-y-1 pl-2">
                  <span className="text-2xl sm:text-3xl font-serif font-light text-white block">500+</span>
                  <span className="text-[9px] uppercase tracking-wider text-white/50 block font-sans">Projects Done</span>
                </div>
                <div className="space-y-1 pl-2">
                  <span className="text-2xl sm:text-3xl font-serif font-light text-white block">10+</span>
                  <span className="text-[9px] uppercase tracking-wider text-white/50 block font-sans">Years Trust</span>
                </div>
              </div>

              {/* Small branding text under stats */}
              <div className="relative z-10 text-center pt-4 border-t border-white/5 text-[9px] text-white/40 uppercase tracking-widest font-sans font-medium">
                WALLSPACES Wallcoverings Ltd.
              </div>
            </div>
          </div>

        </div>

        {/* Partner brand logos grid row (Highly clean & luxurious) */}
        <div className="mt-20 pt-10 border-t border-beige-dark">
          <div className="text-center mb-8">
            <span className="text-[9px] font-sans uppercase tracking-widest text-[#5A6E5F] font-semibold italic">
              Trusted by Premier Luxury Hotels
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12 items-center justify-items-center">
            {PARTNER_LOGOS.map((partner, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center justify-center text-center opacity-40 hover:opacity-85 transition-opacity duration-300 select-none cursor-default"
              >
                {/* Simulated minimal high-end logo */}
                <span className="font-serif text-sm font-bold tracking-[0.25em] text-[#1B3022] uppercase">
                  {partner.name}
                </span>
                <span className="text-[7px] font-sans tracking-widest text-forest-green/70 uppercase font-semibold mt-0.5 opacity-80 block">
                  {partner.subText}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

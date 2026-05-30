import React from 'react';
import { motion } from 'motion/react';
import { HERO_IMAGE_PATH, STATS_DATA } from '../data';
import { IconResolver } from './IconResolver';

interface HeroProps {
  onExploreClick: () => void;
  onConsultClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onConsultClick }) => {
  return (
    <section id="home" className="relative bg-luxury-beige pt-8 pb-16 md:pb-24 overflow-hidden border-b border-beige-dark">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Copy block - spans 5 columns */}
        <div className="lg:col-span-5 space-y-6 md:space-y-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {/* Super subtitle */}
            <div className="flex items-center space-x-2 text-forest-green/70">
              <span className="w-6 h-[1px] bg-forest-green/40" />
              <span className="text-[10px] sm:text-xs font-sans font-medium tracking-[0.3em] uppercase italic">
                Est. 1994 • wallpaper design
              </span>
            </div>
            
            {/* Big Elegant Title */}
            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-serif font-light text-forest-green tracking-tight leading-[1.0] mb-6">
              Curated Interiors<br className="hidden sm:inline" />
              <span className="italic text-forest-light font-serif">for Modern Life.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base text-forest-green/80 font-sans font-light leading-relaxed max-w-xl"
          >
            We create interactive, customized wallpaper designs for homes, hotels, and commercial spaces that leave a lasting impression of tactile luxury.
          </motion.p>

          {/* Pair of buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
          >
            <button
              onClick={onExploreClick}
              className="flex items-center justify-center space-x-3 px-6 py-3 bg-forest-green text-luxury-beige text-xs font-sans uppercase tracking-[0.2em] hover:bg-forest-light transition-all duration-200"
            >
              <span>Explore Our Work</span>
              <IconResolver 
                name="arrowright" 
                size={14} 
                className="transform group-hover:translate-x-1.5 transition-transform duration-200 text-luxury-beige" 
              />
            </button>

            <button
              onClick={onConsultClick}
              className="flex items-center justify-center space-x-2 px-6 py-3 border border-forest-green text-forest-green text-xs font-sans uppercase tracking-[0.2em] hover:bg-forest-green hover:text-luxury-beige transition-all duration-200"
            >
              <IconResolver name="calendar" size={13} />
              <span>Book Consultation</span>
            </button>
          </motion.div>
        </div>

        {/* Right Preview image - spans 7 columns */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 relative"
        >
          {/* Main Hero Showcase Visual Frame */}
          <div className="relative border border-beige-dark p-2 bg-white/50 aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/11]">
            <img 
              src={HERO_IMAGE_PATH} 
              alt="Luxury wallpaper design showroom sofa interior" 
              className="w-full h-full object-cover grayscale-[15%] brightness-[95%] contrast-[105%]"
              referrerPolicy="no-referrer"
            />
            {/* Beautiful dark warm gradient vignette at the bottom */}
            <div className="absolute inset-0 bg-transparent" />
            
            {/* Elegant luxury framing overlay info */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 px-4 py-2 bg-forest-green/90 text-luxury-beige hidden sm:flex items-center space-x-2 text-[10px] uppercase tracking-widest font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse" />
              <span>Featured Mural: Botanical Imperial</span>
            </div>
          </div>

          {/* Social proof floating card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="absolute top-6 right-[-10px] md:top-12 md:right-[-20px] bg-white border border-beige-dark p-3 flex items-center space-x-3 max-w-[240px]"
          >
            <div className="flex -space-x-1.5 overflow-hidden">
              <img
                className="inline-block h-6 w-6 rounded-full ring-1 ring-white object-cover"
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80"
                alt="Client reviews avatar"
                referrerPolicy="no-referrer"
              />
              <img
                className="inline-block h-6 w-6 rounded-full ring-1 ring-white object-cover"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
                alt="Client reviews avatar"
                referrerPolicy="no-referrer"
              />
              <img
                className="inline-block h-6 w-6 rounded-full ring-1 ring-white object-cover"
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80"
                alt="Client reviews avatar"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Stars and score */}
            <div className="flex flex-col">
              <div className="flex items-center text-forest-green space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <IconResolver key={i} name="star" size={10} className="fill-forest-green" />
                ))}
              </div>
              <div className="mt-0.5 text-[10px] font-sans text-forest-green/80 uppercase tracking-widest">
                <span className="font-bold">4.9 Score</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Overlapping Statistics Container (Centered & highly clean) */}
      <div className="relative mt-12 md:mt-16 max-w-7xl mx-auto px-6 z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-b border-beige-dark py-8 px-4 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-beige-dark/60 bg-white/20"
        >
          {STATS_DATA.map((stat) => (
            <div 
              key={stat.id} 
              className="flex flex-col items-center justify-center text-center px-4"
            >
              <span className="text-3xl sm:text-4xl font-serif font-light tracking-tight text-forest-green">
                {stat.value}
              </span>
              <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-forest-green/60 mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

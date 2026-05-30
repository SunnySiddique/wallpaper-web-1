import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SWATCHES_DATA } from '../data';
import { Swatch } from '../types';
import { IconResolver } from './IconResolver';

export const ExploreMaterials: React.FC = () => {
  const [selectedSwatch, setSelectedSwatch] = useState<Swatch>(SWATCHES_DATA[0]);

  return (
    <section id="explore-materials" className="relative py-20 bg-luxury-beige border-b border-beige-dark">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Luxury Green Panel Frame */}
        <div className="bg-[#1B3022] rounded-none overflow-hidden text-[#F2EEE9] p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border border-beige-dark">
          
          {/* Left Text Block - spans 5 columns */}
          <div className="lg:col-span-5 space-y-6 lg:space-y-8">
            <div className="space-y-4">
              <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.25em] text-[#5A6E5F]">
                Explore Materials
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light tracking-tight text-white leading-tight">
                Touch. Feel. <br className="hidden sm:inline" />
                Experience <br className="hidden sm:inline" />
                <span className="italic block text-[#5A6E5F]">Premium Quality.</span>
              </h2>
              <p className="text-xs font-sans font-light leading-relaxed text-luxury-beige/70 max-w-sm">
                Explore our wide range of luxury wallpapers and finishes. Select a texture and see it come to life in your space.
              </p>
            </div>

            {/* Interactive metadata display based on selected swatch */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSwatch.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-4 pt-6 border-t border-white/10"
              >
                <div>
                  <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-[#5A6E5F] block">
                    Active Texture Selection
                  </span>
                  <h3 className="text-xl font-serif text-white mt-1 font-light italic">
                    {selectedSwatch.name}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-white/60 block uppercase text-[9px] tracking-wider">Style Category</span>
                    <span className="font-sans font-medium text-[#F2EEE9] mt-0.5 block">{selectedSwatch.style}</span>
                  </div>
                  <div>
                    <span className="text-white/60 block uppercase text-[9px] tracking-wider">Atmosphere</span>
                    <span className="font-sans font-medium text-[#F2EEE9] mt-0.5 block">{selectedSwatch.vibe}</span>
                  </div>
                </div>

                {/* Technical badges list */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {selectedSwatch.keyFeatures.map((feat, i) => (
                    <span 
                      key={i} 
                      className="px-2 py-1 rounded-none bg-white/5 hover:bg-white/10 text-[9px] text-white/90 tracking-wide font-sans cursor-default transition-all border border-white/5"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div>
              <button className="flex items-center space-x-2 px-6 py-3 bg-[#5A6E5F] text-white text-xs font-sans uppercase tracking-[0.2em] hover:bg-white hover:text-[#1B3022] transition-all">
                <span>Request Sample Swatch</span>
                <IconResolver name="arrowright" size={12} />
              </button>
            </div>
          </div>

          {/* Right Interactive Mockup + Swatches selector - spans 7 columns */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-6 items-center">
            
            {/* Swatch tiles column - spans 3 cols */}
            <div className="col-span-3 sm:col-span-2 flex flex-col gap-3">
              <span className="text-[9px] font-sans uppercase tracking-widest text-[#5A6E5F] text-center mb-1">
                Textures
              </span>
              {SWATCHES_DATA.map((swatch) => (
                <button
                  key={swatch.id}
                  onClick={() => setSelectedSwatch(swatch)}
                  className={`relative p-1 border transition-all overflow-hidden aspect-square rounded-none ${
                    selectedSwatch.id === swatch.id
                      ? 'border-white scale-105'
                      : 'border-white/10 hover:border-white/30 scale-100'
                  }`}
                >
                  <img
                    src={swatch.imageUrl}
                    alt={swatch.name}
                    className="w-full h-full object-cover rounded-none"
                    referrerPolicy="no-referrer"
                  />
                  {selectedSwatch.id === swatch.id && (
                    <span className="absolute inset-x-0 bottom-0 top-0 bg-transparent flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Large Preview Panel - spans 9/10 cols */}
            <div className="col-span-9 sm:col-span-10 relative aspect-[4/3] rounded-none overflow-hidden border border-white/10 bg-[#FAF6F0]">
              
              {/* Wallpaper Layer - changing dynamically with transition */}
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={selectedSwatch.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 w-full h-full"
                  style={{
                    backgroundImage: `url(${selectedSwatch.patternUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
              </AnimatePresence>

              {/* Seamless glass overlay shading to model 3D light & shadows of real room */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 mix-blend-multiply pointer-events-none" />
              <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/15 to-black/50 pointer-events-none" />

              {/* Couch/sofa description layout */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-none bg-[#1B3022]/90 border border-white/5 flex items-start justify-between text-white select-none">
                <div className="space-y-1">
                  <span className="text-[9px] font-sans text-[#5A6E5F] font-semibold tracking-widest uppercase">
                    Virtual Rendering
                  </span>
                  <p className="text-xs font-serif font-light text-white/90">
                    Styled with <span className="text-[#EAE6E1] font-sans font-medium">{selectedSwatch.category}</span> finish
                  </p>
                </div>
                {/* Visualizer Expand Mode indicator button */}
                <div className="w-6 h-6 rounded-none bg-white/10 flex items-center justify-center text-white/80 border border-white/10">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75v4.5m0-4.5h-4.5m4.5 0L15 9m5.25 11.25v-4.5m0 4.5h-4.5m4.5 0l-5.25-5.25" />
                  </svg>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

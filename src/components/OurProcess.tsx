import React from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data';
import { IconResolver } from './IconResolver';

export const OurProcess: React.FC = () => {
  return (
    <section id="our-process" className="relative py-20 bg-luxury-beige overflow-hidden border-b border-beige-dark">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="space-y-3 mb-16 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-2 text-forest-green/70">
            <span className="text-[10px] font-sans font-medium uppercase tracking-[0.25em] italic">Process Timeline</span>
            <span className="w-8 h-[1px] bg-forest-green/30" />
          </div>
          <h2 className="text-4xl font-serif font-light tracking-tight text-forest-green">
            From Vision to Masterpiece
          </h2>
        </div>

        {/* Timeline Grid Container */}
        <div className="relative">
          {/* Connecting Line: Desktop only */}
          <div className="absolute top-[34px] left-[10%] right-[10%] h-[1px] border-t border-[#D1CEC7] hidden lg:block z-0" />

          {/* Steps Grid: Responsive layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-6 relative z-10">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center md:items-start lg:items-center text-center md:text-left lg:text-center group"
              >
                
                {/* Step Top Visual Row */}
                <div className="flex items-center space-x-3 mb-4 lg:mb-6 lg:space-x-0 lg:flex-col lg:relative">
                  
                  {/* Step Code Number (e.g. 01) */}
                  <span className="text-[10px] font-sans font-semibold text-forest-green/40 tracking-widest uppercase lg:absolute lg:top-[-24px] lg:left-1/2 lg:-translate-x-1/2">
                    {step.number}
                  </span>

                  {/* Sharp Rectangle Node Icon Block */}
                  <div className="relative flex items-center justify-center w-12 h-12 border border-beige-dark bg-white/40 text-forest-green group-hover:bg-[#1B3022] group-hover:text-white transition-all duration-300">
                    <IconResolver name={step.iconName} size={15} />
                  </div>
                </div>

                {/* Details Block */}
                <div className="space-y-2 max-w-[200px] md:max-w-none lg:max-w-[200px]">
                  <h3 className="text-xs font-semibold font-sans uppercase tracking-wider text-[#1B3022]">
                    {step.title}
                  </h3>
                  <p className="text-[11px] text-forest-green/70 leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>

              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhatWeDo } from './components/WhatWeDo';
import { RecentProjects } from './components/RecentProjects';
import { ExploreMaterials } from './components/ExploreMaterials';
import { OurProcess } from './components/OurProcess';
import { Testimonials } from './components/Testimonials';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { Project } from './types';
import { IconResolver } from './components/IconResolver';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Smooth scroll helper
  const navigateToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset for sticky header
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // If heading to contact, flash a visual queue
      if (sectionId === 'contact') {
        setTimeout(() => {
          const formElement = element.querySelector('form');
          if (formElement) {
            formElement.classList.add('ring-2', 'ring-gold-accent/40', 'scale-[1.01]');
            setTimeout(() => {
              formElement.classList.remove('ring-2', 'ring-gold-accent/40', 'scale-[1.01]');
            }, 1000);
          }
        }, 800);
      }
    }
  };

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-luxury-beige selection:bg-forest-green selection:text-luxury-beige antialiased">
      {/* Header and navigation bar */}
      <Header 
        onQuoteClick={() => navigateToSection('contact')} 
        onNavigate={navigateToSection} 
      />

      <main className="flex-grow">
        {/* Hero Banner Section with initial floating metrics */}
        <Hero 
          onExploreClick={() => navigateToSection('recent-projects')} 
          onConsultClick={() => navigateToSection('contact')} 
        />

        {/* What We Do / Core design capabilities */}
        <WhatWeDo 
          onAllServicesClick={() => navigateToSection('contact')} 
          onCardClick={(cardId) => navigateToSection('recent-projects')} 
        />

        {/* Dynamic Showcase Project Grid with filters */}
        <RecentProjects 
          onProjectClick={(proj) => setSelectedProject(proj)} 
          onViewAllClick={() => navigateToSection('contact')} 
        />

        {/* Interactive Material Wallpaper visualizer */}
        <ExploreMaterials />

        {/* Our Process steps segment */}
        <OurProcess />

        {/* Testimonials, milestones metrics & partner logos */}
        <Testimonials />

        {/* Let's Create / Consultation Booking form */}
        <ContactForm />
      </main>

      {/* Structured Footer */}
      <Footer onNavigate={navigateToSection} />

      {/* Beautiful overlay modal details for selected projects */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark glass backdrop filter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative bg-luxury-beige text-forest-green rounded-3xl overflow-hidden max-w-4xl w-full max-h-[90vh] shadow-2xl border border-luxury-cream grid grid-cols-1 md:grid-cols-12 z-10 text-left"
            >
              {/* Left Close Button (Mobile float) */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-forest-green hover:text-white transition-all cursor-pointer shadow-md focus:outline-none border border-white/10"
                aria-label="Close detail modal"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Photo Showcase Column - spans 6 cols */}
              <div className="md:col-span-7 h-[250px] md:h-[500px] relative">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent pointer-events-none" />
                
                {/* Embedded tag logo inside card */}
                <div className="absolute bottom-6 left-6 text-white text-xs font-display tracking-widest uppercase bg-black/30 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/10">
                  {selectedProject.category} space
                </div>
              </div>

              {/* Copy Details Column - spans 5 cols */}
              <div className="md:col-span-5 p-6 sm:p-10 flex flex-col justify-between h-[400px] md:h-[500px] overflow-y-auto">
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="text-[10px] font-display uppercase tracking-widest text-[#C2B7A8] font-bold">
                      Bespoke Wallpaper Studio
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-serif font-medium text-forest-green">
                      {selectedProject.title}
                    </h3>
                    <p className="text-xs text-forest-green/70 flex items-center gap-1.5 pt-0.5">
                      <IconResolver name="mappin" size={12} className="text-gold-accent" />
                      <span>{selectedProject.location}</span>
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-forest-green/80 font-sans leading-relaxed font-light">
                    This elegant wallpaper project was designed to harmonize perfectly with the architectural parameters of the space. Every roll was tailored using premium, organic fiber bases and reflective luxury metallic details to construct an exquisite, ambient visual texture.
                  </p>

                  {/* Built metrics */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-forest-green/10 text-xs">
                    <div>
                      <span className="text-stone-400 block uppercase text-[10px] tracking-wider">Base Material</span>
                      <span className="font-sans font-medium text-[#143016] mt-0.5 block">Premium Non-Woven Silk</span>
                    </div>
                    <div>
                      <span className="text-stone-400 block uppercase text-[10px] tracking-wider">Installation Time</span>
                      <span className="font-sans font-medium text-[#143016] mt-0.5 block">1.5 Working Days</span>
                    </div>
                  </div>
                </div>

                {/* Call to action at the bottom of modal */}
                <div className="pt-6 border-t border-forest-green/10 flex flex-col gap-2.5">
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      navigateToSection('contact');
                    }}
                    className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-xl bg-[#143016] text-[#FAF6F0] hover:bg-[#1E3F20] text-xs font-semibold tracking-wider uppercase transition-colors shadow"
                  >
                    <span>Request Wallpaper Concept</span>
                    <IconResolver name="arrowright" size={13} />
                  </button>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="w-full py-3 rounded-xl border border-forest-green/10 hover:bg-[#143016]/5 text-forest-green text-xs font-sans font-light tracking-wide transition-colors"
                  >
                    Back to Gallery
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

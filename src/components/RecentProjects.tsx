import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';
import { IconResolver } from './IconResolver';

interface RecentProjectsProps {
  onProjectClick: (project: Project) => void;
  onViewAllClick: () => void;
}

export const RecentProjects: React.FC<RecentProjectsProps> = ({ onProjectClick, onViewAllClick }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'residential' | 'hospitality' | 'commercial'>('all');

  const filters: { label: string; value: typeof activeFilter }[] = [
    { label: 'All Projects', value: 'all' },
    { label: 'Residential', value: 'residential' },
    { label: 'Hospitality', value: 'hospitality' },
    { label: 'Commercial', value: 'commercial' }
  ];

  const filteredProjects = activeFilter === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === activeFilter);

  // Map to find specific project from the array safely
  const p1 = PROJECTS_DATA.find(p => p.id === 'proj1');
  const p2 = PROJECTS_DATA.find(p => p.id === 'proj2');
  const p3 = PROJECTS_DATA.find(p => p.id === 'proj3');
  const p4 = PROJECTS_DATA.find(p => p.id === 'proj4');

  return (
    <section id="recent-projects" className="relative py-20 bg-luxury-beige border-b border-beige-dark">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading & Interactive Filter Pills Row */}
        <div className="flex flex-col items-center space-y-6 text-center mb-12">
          <div className="space-y-3">
            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-forest-green/60 block font-medium italic">
              Our Recent Projects
            </span>
            <h2 className="text-4xl font-serif font-light tracking-tight text-forest-green">
              Crafted Luxury Spaces
            </h2>
          </div>

          {/* Filter Pills list */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-5 py-2 font-sans text-[10px] uppercase font-semibold tracking-[0.2em] transition-all duration-300 ${
                  activeFilter === filter.value
                    ? 'bg-forest-green text-luxury-beige'
                    : 'bg-white/40 text-forest-green hover:bg-white/80 border-b border-forest-green/20 hover:border-forest-green'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project Grid Layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            {/* If fully displaying all projects, map with exact staggered custom composition as reference image */}
            {activeFilter === 'all' && p1 && p2 && p3 && p4 ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                
                {/* Column 1: Tall Card - Modern Elegance (Mumbai) */}
                <div className="lg:col-span-4">
                  <ProjectCard 
                    project={p1} 
                    isTall={true} 
                    onClick={() => onProjectClick(p1)} 
                  />
                </div>

                {/* Column 2: Two Stacked Cards - Bedroom & Restaurant */}
                <div className="lg:col-span-4 flex flex-col gap-6 lg:gap-8 justify-between">
                  <ProjectCard 
                    project={p2} 
                    onClick={() => onProjectClick(p2)} 
                  />
                  <ProjectCard 
                    project={p3} 
                    onClick={() => onProjectClick(p3)} 
                  />
                </div>

                {/* Column 3: Tall Card - Corporate Office (Bangalore) */}
                <div className="lg:col-span-4">
                  <ProjectCard 
                    project={p4} 
                    isTall={true} 
                    onClick={() => onProjectClick(p4)} 
                  />
                </div>

              </div>
            ) : (
              /* Simple responsive grid for filtered lists */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filteredProjects.map((project) => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    onClick={() => onProjectClick(project)} 
                  />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Centered actions below */}
        <div className="flex justify-center mt-12">
          <button
            onClick={onViewAllClick}
            className="flex items-center space-x-2 px-8 py-3.5 border border-forest-green text-forest-green text-[10px] font-sans uppercase tracking-[0.2em] font-medium hover:bg-forest-green hover:text-[#F2EEE9] transition-all duration-300"
          >
            <span>View All Projects</span>
            <IconResolver name="arrowright" size={11} />
          </button>
        </div>

      </div>
    </section>
  );
};

/* Individual Project Card Sub-Component */
interface ProjectCardProps {
  project: Project;
  isTall?: boolean;
  onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, isTall = false, onClick }) => {
  return (
    <motion.div
      onClick={onClick}
      className={`relative group cursor-pointer border border-beige-dark bg-white/40 p-2 flex ${
        isTall 
          ? 'aspect-[3/4] lg:h-full' 
          : 'aspect-[16/10] sm:aspect-[16/9]'
      }`}
    >
      <div className="relative w-full h-full overflow-hidden">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover grayscale-[10%] brightness-[95%] duration-700 group-hover:grayscale-0 group-hover:scale-[1.03] transition-all"
          referrerPolicy="no-referrer"
        />
        {/* Dynamic luxury dark radial and gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B3022]/90 via-[#1B3022]/20 to-transparent transition-all" />

        {/* Title block at outer left bottom */}
        <div className="absolute bottom-4 left-4 right-12 text-white pointer-events-none select-none">
          <h3 className="text-base font-serif font-light text-white leading-tight">
            {project.title}
          </h3>
          <span className="text-[10px] font-sans text-white/75 mt-0.5 block tracking-widest uppercase">
            {project.location}
          </span>
        </div>

        {/* Sharp Icon layout bottom right */}
        <div className="absolute bottom-4 right-4 flex items-center justify-center w-8 h-8 border border-white/20 bg-[#1B3022]/60 text-white group-hover:bg-white group-hover:text-forest-green transition-all transform group-hover:translate-x-0.5">
          <IconResolver name="arrowright" size={12} />
        </div>
      </div>
    </motion.div>
  );
};

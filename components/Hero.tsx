import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { HERO_CONTENT, CONTACT_INFO } from '../constants';
import Cricket3DScene from './Cricket3DScene';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center bg-[#001B40] overflow-hidden pt-20 lg:pt-0">
      
      {/* Background Ambience - Single unified gradient for the whole section */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(30,58,138,0.3),transparent_50%)] z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(220,20,60,0.1),transparent_50%)] z-0 pointer-events-none" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-4 items-center h-full relative z-10 w-full">
        
        {/* Left Column: Text Content */}
        <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left z-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mb-6 flex items-center gap-3"
            >
              <span className="h-[2px] w-12 bg-[#DC143C]" />
              <span className="text-white/80 tracking-[0.2em] uppercase font-bold text-sm">
                {HERO_CONTENT.role}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter text-white leading-[0.9] mb-8 font-display drop-shadow-2xl"
            >
              {HERO_CONTENT.headline}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DC143C] to-[#4185F2]">
                Software.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="text-lg md:text-xl text-gray-300 font-light mb-10 max-w-xl leading-relaxed"
            >
              {HERO_CONTENT.subHeadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <a
                href="#projects"
                className="px-8 py-4 bg-[#DC143C] text-white font-bold uppercase tracking-wider hover:bg-[#B91132] transition-colors border-2 border-[#DC143C] shadow-lg text-center"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-8 py-4 bg-transparent border-2 border-white/20 text-white font-bold uppercase tracking-wider hover:bg-white hover:text-[#001B40] transition-colors text-center"
              >
                Contact Me
              </a>
            </motion.div>

            {/* Social Links Mini Bar */}
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 2 }}
               className="mt-12 flex gap-6 text-gray-400"
            >
                <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors"><Github size={20} /></a>
                <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors"><Mail size={20} /></a>
            </motion.div>
        </div>

        {/* Right Column: Interactive Scene */}
        {/* Removed masks and complex positioning to allow full integration with the background */}
        <div className="order-1 lg:order-2 w-full flex justify-center lg:justify-end items-center relative h-[50vh] lg:h-[80vh]">
             <Cricket3DScene />
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2.5, duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
      >
        <ArrowDown className="text-white/30 w-6 h-6" />
      </motion.div>
    </section>
  );
};

export default Hero;
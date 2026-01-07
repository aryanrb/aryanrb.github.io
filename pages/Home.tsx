import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const Home: React.FC = () => {
  return (
    <PageTransition>
      <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden bg-[#001B40]">
        
        {/* Immersive Background: TU Cricket Ground Vibe */}
        <div className="absolute inset-0 z-0">
          {/* Using a mountain/stadium composite since we can't generate real-time AI. 
              This image gives the vibe of open ground + mountains. */}
          
          {/* Overlay to enforce Nepal Blue tint */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#003893]/60 via-[#001B40]/70 to-[#001B40]" />
          
          {/* Pitch Texture Overlay */}
          <div className="absolute inset-0 pitch-texture pointer-events-none opacity-10" />
        </div>

        {/* Floating Particles (Dust/Atmosphere) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: Math.random() * 1000, x: Math.random() * 1000, opacity: 0 }}
              animate={{ y: -100, opacity: [0, 0.5, 0] }}
              transition={{ duration: 5 + Math.random() * 5, repeat: Infinity, delay: Math.random() * 5 }}
              className="absolute w-1 h-1 bg-white rounded-full blur-[1px]"
            />
          ))}
        </div>

        <div className="z-10 text-center px-4 max-w-6xl relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-6 flex items-center justify-center gap-3"
          >
            <span className="h-[3px] w-12 bg-[#DC143C]" />
            <span className="text-white tracking-widest uppercase font-bold text-sm md:text-base drop-shadow-md">
              Full-Stack Software Developer
            </span>
            <span className="h-[3px] w-12 bg-[#DC143C]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-9xl font-bold uppercase tracking-tighter text-white leading-none mb-8 font-display drop-shadow-2xl"
          >
            Building Scalable
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DC143C] to-[#4185F2]">
              Software
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl md:text-3xl text-gray-200 font-light mb-12 italic"
          >
            "One Innings at a Time."
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col md:flex-row gap-6 justify-center"
          >
            <Link
              to="/about"
              className="group px-8 py-4 bg-[#DC143C] text-white font-bold uppercase tracking-wider hover:bg-[#B91132] transition-colors shadow-[0_0_20px_rgba(220,20,60,0.5)] flex items-center justify-center gap-2"
            >
              View My Journey <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/projects"
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold uppercase tracking-wider hover:bg-white hover:text-[#003893] transition-colors shadow-lg"
            >
              Explore Projects
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Home;
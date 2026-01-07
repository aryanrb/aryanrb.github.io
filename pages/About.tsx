import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Calendar } from 'lucide-react';
import { BIO } from '../constants';
import PageTransition from '../components/PageTransition';

const About: React.FC = () => {
  return (
    <PageTransition>
      <section className="pt-32 pb-24 px-4 bg-[#F3F4F6] min-h-screen relative overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          
          {/* Player Card Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/3"
          >
            <div className="bg-white p-4 rounded-lg shadow-2xl">
              <div className="bg-[#003893] h-96 rounded flex items-center justify-center overflow-hidden relative border-4 border-[#DC143C]">
                <img 
                  src="https://picsum.photos/400/600?grayscale" 
                  alt="Aryan Rajbhandari" 
                  className="object-cover w-full h-full opacity-90 hover:opacity-100 transition-opacity mix-blend-luminosity"
                />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-[#003893] to-transparent h-32" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-white text-4xl font-bold font-display uppercase italic">Aryan R.</h3>
                  <span className="text-[#DC143C] font-bold tracking-widest uppercase text-sm">Nepal</span>
                </div>
              </div>
              <div className="mt-4 flex justify-between items-center text-[#003893]">
                <div className="text-center">
                  <span className="block text-xs font-bold tracking-widest uppercase text-gray-400">Matches</span>
                  <span className="text-3xl font-bold font-display">50+</span>
                </div>
                <div className="w-[1px] h-8 bg-gray-200" />
                <div className="text-center">
                  <span className="block text-xs font-bold tracking-widest uppercase text-gray-400">Exp</span>
                  <span className="text-3xl font-bold font-display">5 Yrs</span>
                </div>
                <div className="w-[1px] h-8 bg-gray-200" />
                <div className="text-center">
                  <span className="block text-xs font-bold tracking-widest uppercase text-gray-400">Role</span>
                  <span className="text-3xl font-bold font-display">Dev</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <div className="w-full md:w-2/3 text-[#003893]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h2 className="text-[#DC143C] font-bold text-lg tracking-widest uppercase mb-2">Player Profile</h2>
              <h3 className="text-5xl md:text-6xl font-bold font-display uppercase mb-8">Aryan Rajbhandari</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 bg-white p-4 rounded shadow-sm border-l-4 border-[#003893]">
                  <Briefcase className="text-[#DC143C]" size={20} />
                  <span className="font-semibold">Full-Stack Software Developer</span>
                </div>
                <div className="flex items-center gap-3 bg-white p-4 rounded shadow-sm border-l-4 border-[#003893]">
                  <MapPin className="text-[#DC143C]" size={20} />
                  <span className="font-semibold">Kathmandu, Nepal</span>
                </div>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 relative">
                <span className="absolute top-4 left-4 text-6xl text-gray-100 font-serif leading-none">"</span>
                <p className="text-lg text-gray-600 leading-relaxed relative z-10">
                  {BIO}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default About;
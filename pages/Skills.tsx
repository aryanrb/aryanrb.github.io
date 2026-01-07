import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS_DATA } from '../constants';
import PageTransition from '../components/PageTransition';

const Skills: React.FC = () => {
  return (
    <PageTransition>
      <section className="pt-32 pb-24 px-4 bg-[#001B40] min-h-screen">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span className="text-[#DC143C] font-bold tracking-widest uppercase">Performance Stats</span>
            <h2 className="text-4xl md:text-6xl text-white font-display uppercase mt-2">Skill Scoreboard</h2>
          </motion.div>

          <div className="bg-[#00224D] border-8 border-[#003893] rounded-xl p-4 md:p-8 shadow-2xl relative overflow-hidden">
             {/* LED Texture */}
             <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '4px 4px' }}></div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {SKILLS_DATA.map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-black/40 border border-[#003893]/50 p-6 rounded"
                >
                  <div className="flex justify-between items-center mb-6 border-b border-[#003893]/50 pb-2">
                    <h3 className="text-white font-mono text-xl uppercase tracking-tighter">{category.title}</h3>
                    <div className="w-3 h-3 rounded-full bg-[#DC143C] animate-pulse" />
                  </div>

                  <ul className="space-y-4">
                    {category.skills.map((skill, i) => (
                      <li key={i} className="flex items-center justify-between group">
                        <span className="text-[#4185F2] font-mono text-lg uppercase group-hover:text-[#DC143C] transition-colors">
                          {skill}
                        </span>
                        <span className="text-[#DC143C] font-mono text-sm">
                          {85 + Math.floor(Math.random() * 15)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
            
             <div className="mt-8 border-t-2 border-[#DC143C] pt-4 flex justify-between items-center text-xs md:text-sm text-gray-400 font-mono uppercase">
               <span>Live Data Feed</span>
               <span>TU Cricket Ground</span>
             </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Skills;
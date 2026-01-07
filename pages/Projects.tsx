import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS_DATA } from '../constants';
import { ExternalLink, Code } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const Projects: React.FC = () => {
  return (
    <PageTransition>
      <section className="pt-32 pb-24 px-4 bg-[#001B40] min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-6">
            <div>
              <span className="text-[#DC143C] font-bold tracking-widest uppercase">Video Replay</span>
              <h2 className="text-5xl md:text-7xl text-white font-display uppercase mt-2">Match Highlights</h2>
            </div>
            <div className="hidden md:block">
              <span className="text-gray-400 font-mono text-sm uppercase">Selected Works 2021-2024</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PROJECTS_DATA.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-[#00224D] border border-white/10 overflow-hidden rounded-lg hover:border-[#DC143C] transition-colors duration-300 flex flex-col"
              >
                <div className="h-2 bg-[#DC143C] w-0 group-hover:w-full transition-all duration-500" />
                
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-2xl font-bold text-white font-display uppercase leading-tight group-hover:text-[#DC143C] transition-colors">
                      {project.title}
                    </h3>
                    <Code className="text-gray-500 group-hover:text-[#DC143C]" />
                  </div>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.techStack.map((t) => (
                      <span key={t} className="text-xs text-[#003893] bg-white px-2 py-1 font-bold uppercase rounded-sm">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-4 text-gray-300 flex-grow">
                    <div>
                      <span className="text-[#DC143C] text-xs font-bold uppercase tracking-wider block mb-1">Role</span>
                      <p className="text-sm">{project.role}</p>
                    </div>
                    <div>
                      <span className="text-[#DC143C] text-xs font-bold uppercase tracking-wider block mb-1">The Play</span>
                      <p className="text-sm">{project.description}</p>
                    </div>
                    <div>
                      <span className="text-[#DC143C] text-xs font-bold uppercase tracking-wider block mb-1">Impact</span>
                      <p className="text-white text-sm italic border-l-2 border-[#DC143C] pl-3">
                        "{project.impact}"
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                    <button className="flex items-center gap-2 text-sm font-bold uppercase text-white hover:text-[#DC143C] transition-colors">
                      View Replay <ExternalLink size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Projects;
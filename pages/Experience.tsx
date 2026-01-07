import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE_DATA } from '../constants';
import PageTransition from '../components/PageTransition';

const Experience: React.FC = () => {
  return (
    <PageTransition>
      <section className="pt-32 pb-24 px-4 bg-white text-[#003893] min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#DC143C] font-bold tracking-widest uppercase">Career Timeline</span>
            <h2 className="text-4xl md:text-6xl font-display uppercase mt-2">Innings & Partnerships</h2>
          </div>

          <div className="relative">
            {/* The Pitch (Timeline Line) */}
            <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-[#DC143C]/20 md:-translate-x-1/2" />

            {EXPERIENCE_DATA.map((job, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className={`relative flex flex-col md:flex-row gap-8 mb-16 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Timeline Dot (Ball) */}
                  <div className="absolute left-[20px] md:left-1/2 top-0 w-6 h-6 rounded-full bg-[#DC143C] border-4 border-white shadow-md transform -translate-x-1/2 z-10" />

                  {/* Date */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12'} pt-0 md:pt-1`}>
                    <span className="inline-block py-1 px-3 bg-[#003893] text-white text-sm font-bold uppercase rounded-sm shadow-sm">
                      {job.period}
                    </span>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pl-12' : 'md:pr-12 md:text-right'}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="group bg-[#F3F4F6] p-6 rounded-lg hover:shadow-lg transition-shadow border-l-4 border-[#003893]"
                    >
                      <h3 className="text-2xl font-bold font-display uppercase text-[#003893]">{job.company}</h3>
                      <h4 className="text-[#DC143C] font-bold text-lg mb-4">{job.role}</h4>
                      
                      <ul className={`space-y-2 text-gray-600 leading-relaxed text-sm ${isEven ? '' : 'md:flex md:flex-col md:items-end'}`}>
                        {job.highlights.map((point, i) => (
                          <li key={i} className="flex gap-2 items-start">
                            <span className="mt-1.5 w-1.5 h-1.5 bg-[#DC143C] rounded-full shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {job.techStack && (
                        <div className={`mt-4 flex flex-wrap gap-2 ${!isEven && 'md:justify-end'}`}>
                          {job.techStack.map((tech) => (
                            <span key={tech} className="text-xs font-bold border border-[#003893]/20 px-2 py-1 rounded text-[#003893] uppercase bg-white">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Experience;
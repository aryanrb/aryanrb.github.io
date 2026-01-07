import React from 'react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../constants';
import PageTransition from '../components/PageTransition';

const Education: React.FC = () => {
  return (
    <PageTransition>
      <section className="pt-32 pb-24 px-4 bg-[#003893] min-h-screen flex items-center">
        <div className="max-w-4xl mx-auto w-full">
           <div className="flex items-center justify-center gap-4 mb-12">
             <GraduationCap className="text-white w-12 h-12" />
             <h2 className="text-5xl font-display uppercase text-white">Training Grounds</h2>
           </div>
           
           <div className="grid gap-6">
             {EDUCATION_DATA.map((edu, i) => (
               <div key={i} className="bg-white/10 backdrop-blur border border-white/20 p-8 rounded-lg">
                 <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div>
                        <h4 className="text-2xl font-bold text-white">{edu.degree}</h4>
                        <p className="text-[#DC143C] font-bold uppercase tracking-wider mt-1">{edu.school}</p>
                    </div>
                    <span className="mt-4 md:mt-0 inline-block px-4 py-2 bg-white text-[#003893] font-bold font-mono rounded-full text-sm">
                        {edu.year}
                    </span>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Education;
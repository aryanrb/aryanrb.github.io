import React from 'react';
import { Trophy } from 'lucide-react';
import { AWARDS_DATA } from '../constants';
import PageTransition from '../components/PageTransition';

const Awards: React.FC = () => {
  return (
    <PageTransition>
      <section className="pt-32 pb-24 px-4 bg-[#F3F4F6] min-h-screen flex items-center">
        <div className="max-w-4xl mx-auto w-full">
           <div className="flex items-center justify-center gap-4 mb-12">
             <Trophy className="text-[#DC143C] w-12 h-12" />
             <h2 className="text-5xl font-display uppercase text-[#003893]">Trophy Cabinet</h2>
           </div>
           
           <div className="grid gap-6">
             {AWARDS_DATA.map((award, i) => (
               <div key={i} className="bg-white border-l-8 border-[#DC143C] p-8 rounded shadow-lg flex flex-col md:flex-row items-center justify-between hover:scale-105 transition-transform duration-300">
                 <div>
                   <h4 className="text-2xl font-bold text-[#003893] uppercase">{award.title}</h4>
                   <p className="text-gray-500 mt-2 text-lg">{award.issuer}</p>
                 </div>
                 <div className="mt-4 md:mt-0 text-center md:text-right">
                    <span className="block text-4xl font-bold font-display text-[#DC143C]">{award.year}</span>
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Season</span>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Awards;
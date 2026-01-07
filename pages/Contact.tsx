import React from 'react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import PageTransition from '../components/PageTransition';

const Contact: React.FC = () => {
  return (
    <PageTransition>
      <section className="pt-32 pb-24 px-4 bg-[#DC143C] min-h-screen flex items-center relative overflow-hidden">
        {/* Texture */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px' }} />
        
        <div className="max-w-4xl mx-auto text-center relative z-10 w-full">
          <h2 className="text-6xl md:text-9xl font-display uppercase font-bold mb-8 leading-none text-white drop-shadow-md">
            Post-Match<br/>Interview
          </h2>
          <p className="text-2xl text-white/90 mb-12 max-w-2xl mx-auto font-light">
            Ready to build the next winning project? Let's discuss strategy.
          </p>

          <a 
            href={`mailto:${CONTACT_INFO.email}`} 
            className="inline-block bg-[#001B40] text-white px-12 py-6 text-2xl font-bold uppercase tracking-wider hover:bg-black transition-transform hover:scale-105 shadow-2xl mb-16 border-4 border-[#001B40]"
          >
            Start The Conversation
          </a>

          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center gap-3 text-white hover:text-[#001B40] transition-colors">
              <Phone size={24} />
              <span className="font-mono text-lg">{CONTACT_INFO.phone}</span>
            </a>
            <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-3 text-white hover:text-[#001B40] transition-colors">
              <Mail size={24} />
              <span className="font-mono text-lg">Email Me</span>
            </a>
            <a href={CONTACT_INFO.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white hover:text-[#001B40] transition-colors">
              <Github size={24} />
              <span className="font-mono text-lg">GitHub</span>
            </a>
            <a href={CONTACT_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white hover:text-[#001B40] transition-colors">
              <Linkedin size={24} />
              <span className="font-mono text-lg">LinkedIn</span>
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Contact;
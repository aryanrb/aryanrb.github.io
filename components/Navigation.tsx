import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { name: "Home", href: "#hero", id: "hero" },
    { name: "About", href: "#about", id: "about" },
    { name: "Stats", href: "#skills", id: "skills" },
    { name: "Innings", href: "#experience", id: "experience" },
    { name: "Highlights", href: "#projects", id: "projects" },
    { name: "Awards", href: "#awards", id: "awards" },
    { name: "Education", href: "#education", id: "education" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  // Handle Scroll Spy for Active Section
  useEffect(() => {
    const handleScroll = () => {
      // Navbar background toggle
      setScrolled(window.scrollY > 50);

      // Active Section Detection
      const sections = links.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 100; // Offset for navbar

      for (const section of sections) {
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#001B40]/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
        } px-6 border-b border-white/10`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a 
            href="/" 
            onClick={scrollToTop} 
            className="text-2xl font-bold font-display uppercase tracking-tighter text-white cursor-pointer hover:text-[#DC143C] transition-colors relative z-50" 
            aria-label="Home"
          >
            AR<span className="text-[#DC143C]">.</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex gap-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-sm font-bold uppercase tracking-widest transition-colors relative group py-2 ${
                  activeSection === link.id ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 h-[3px] bg-[#DC143C] transition-all duration-300 ${
                  activeSection === link.id ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white hover:text-[#DC143C] transition-colors z-50"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-40 bg-[#001B40] flex flex-col items-center justify-center gap-8 lg:hidden"
        >
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`text-3xl font-display font-bold uppercase transition-colors ${
                activeSection === link.id ? 'text-[#DC143C]' : 'text-white hover:text-[#DC143C]'
              }`}
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </>
  );
};

export default Navigation;
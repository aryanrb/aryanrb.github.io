import React from 'react';
import Navigation from './components/Navigation';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import PlayerProfile from './components/PlayerProfile';
import SkillScoreboard from './components/SkillScoreboard';
import CareerInnings from './components/CareerInnings';
import ProjectsHighlights from './components/ProjectsHighlights';
import Awards from './components/Awards';
import Education from './components/Education';
import ContactStadium from './components/ContactStadium';

const App: React.FC = () => {
  return (
    <div className="font-sans selection:bg-[#DC143C] selection:text-white">
      <CustomCursor />
      <Navigation />
      
      <main>
        <Hero />
        <PlayerProfile />
        <SkillScoreboard />
        <CareerInnings />
        <ProjectsHighlights />
        <Awards />
        <Education />
        <ContactStadium />
      </main>
    </div>
  );
};

export default App;
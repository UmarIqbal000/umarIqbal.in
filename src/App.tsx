import React from 'react';
import { ScrollProgressBar } from './components/portfolio/MotionPrimitives';
import { Navbar } from './components/portfolio/Navbar';
import { HeroSection } from './components/portfolio/HeroSection';
import { ProjectsBento } from './components/portfolio/ProjectsBento';
import { ExperienceSection } from './components/portfolio/ExperienceSection';
import { ResearchAndSkills } from './components/portfolio/ResearchAndSkills';
import { ContactFooter } from './components/portfolio/ContactFooter';

function App() {
  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA] flex flex-col font-sans overflow-x-hidden">
      <ScrollProgressBar />
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <ProjectsBento />
        <ExperienceSection />
        <ResearchAndSkills />
      </main>

      <ContactFooter />
    </div>
  );
}

export default App;

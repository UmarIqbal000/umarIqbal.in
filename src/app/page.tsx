import React from 'react';
import { Hero } from '@/components/Hero';
import { WorkStages } from '@/components/WorkStages';
import { IndexSection } from '@/components/IndexSection';
import { PathSection } from '@/components/PathSection';
import { AboutAndContact } from '@/components/AboutAndContact';

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <WorkStages />
      <IndexSection />
      <PathSection />
      <AboutAndContact />
    </main>
  );
}

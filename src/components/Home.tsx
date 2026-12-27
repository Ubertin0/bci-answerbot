'use client';

import { useState } from 'react';
import { useFadeBlur } from '../hooks/useFadeBlur';
import Navigation from './Navigation';
import HeroSection from '../sections/HeroSection';
import ProblemSection from '../sections/ProblemSection';
import DemoSection from '../sections/DemoSection';
import ArchitectureSection from '../sections/ArchitectureSection';
import ExpertSection from '../sections/ExpertSection';
import PricingSection from '../sections/PricingSection';
import FaqSection from '../sections/FaqSection';
import ContactSection from '../sections/ContactSection';
import Footer from '../sections/Footer';

export default function Home() {
  useFadeBlur('.fade-blur-element');
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(undefined);

  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <ProblemSection />
        <DemoSection />
        <ArchitectureSection />
        <ExpertSection />
        <PricingSection onSelectPlan={setSelectedPlan} />
        <FaqSection />
        <ContactSection selectedPlan={selectedPlan} />
      </main>
      <Footer />
    </>
  );
}

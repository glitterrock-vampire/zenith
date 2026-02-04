import React from 'react';
import { teaAPI } from '@/api/teaService';

import HeroSection from '@/components/home/HeroSection';
import FeaturedTeas from '@/components/home/FeaturedTeas';
import OriginsSection from '@/components/home/OriginsSection';
import JamaicaStory from '@/components/home/JamaicaStory';
import Footer from '@/components/shared/Footer';

export default function Home() {
  // Get featured teas immediately - no async delay
  const response = teaAPI.getFeaturedTeas();
  const teas = response?.data || [];
  
  console.log('Home component - teas loaded immediately:', teas);

  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <FeaturedTeas teas={teas} />
      <OriginsSection />
      <JamaicaStory />
      <Footer />
    </div>
  );
}
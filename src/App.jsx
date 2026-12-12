import React, { useState } from 'react';
import IntroScreen from './components/IntroScreen';
import HeroSection from './components/HeroSection';
import FallingLeaves from './components/FallingLeaves';
import TogetherSection from './components/TogetherSection';
import MemoriesSection from './components/MemoriesSection';
import GallerySection from './components/GallerySection';
import FamiliesSection from './components/FamiliesSection';
import CountdownSection from './components/CountdownSection';
import VenueSection from './components/VenueSection';
import RsvpSection from './components/RsvpSection';
import BlessingsSection from './components/BlessingsSection';
import ThankYouSection from './components/ThankYouSection';
import './App.css';

export default function App() {
  const [isIntroOpen, setIsIntroOpen] = useState(true);

  return (
    <main className="invitation-app-root">
      {/* Interactive Royal Intro Screen Envelope */}
      <IntroScreen
        isOpen={isIntroOpen}
        onOpen={() => setIsIntroOpen(false)}
      />

      {/* Falling leaves / sakura petals atmospheric background */}
      <FallingLeaves active={!isIntroOpen} />

      <HeroSection isActive={!isIntroOpen} />

      <TogetherSection isActive={!isIntroOpen} />
      <MemoriesSection isActive={!isIntroOpen} />
      <GallerySection isActive={!isIntroOpen} />
      <FamiliesSection />
      <CountdownSection isActive={!isIntroOpen} />

      <VenueSection isActive={!isIntroOpen} />

      <RsvpSection isActive={!isIntroOpen} />

      <BlessingsSection isActive={!isIntroOpen} />

      {/* THANK YOU */}
      <ThankYouSection />
    </main>
  );
}

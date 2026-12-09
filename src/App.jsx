import React, { useState } from 'react';
import IntroScreen from './components/IntroScreen';
import BlossomBranches from './components/BlossomBranches';
import FloralBackground from './components/FloralBackground';
import InvitationCard from './components/InvitationCard';
import FallingLeaves from './components/FallingLeaves';
import TogetherSection from './components/TogetherSection';
import MemoriesSection from './components/MemoriesSection';
import FamiliesSection from './components/FamiliesSection';
import CountdownSection from './components/CountdownSection';
import CeremonySection from './components/CeremonySection';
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

      {/* SECTION 1: HERO WEDDING INVITATION */}
      <section className="hero-section" id="hero">
        {/* Outer blossom branches framing the viewport */}
        <BlossomBranches isActive={!isIntroOpen} />

        {/* Central animated floral wreath with invitation card */}
        <FloralBackground isActive={!isIntroOpen} showReplay={false}>
          <InvitationCard isVisible={!isIntroOpen} />
        </FloralBackground>
      </section>

      <TogetherSection isActive={!isIntroOpen} />
      <MemoriesSection isActive={!isIntroOpen} />
      <FamiliesSection />
      <CountdownSection />

      {/* CEREMONIES & FUNCTIONS */}
      <CeremonySection />

      {/* THANK YOU & BLESSINGS */}
      <ThankYouSection />
    </main>
  );
}

import React, { useState } from 'react';
import IntroScreen from './components/IntroScreen';
import BlossomBranches from './components/BlossomBranches';
import FloralBackground from './components/FloralBackground';
import InvitationCard from './components/InvitationCard';
import FallingLeaves from './components/FallingLeaves';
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
      <FallingLeaves />

      {/* SECTION 1: HERO WEDDING INVITATION */}
      <section className="hero-section" id="hero">
        {/* Outer blossom branches framing the viewport */}
        <BlossomBranches />

        {/* Central animated floral wreath with invitation card */}
        <FloralBackground showReplay={false}>
          <InvitationCard />
        </FloralBackground>
      </section>

      {/* SECTION 2: CEREMONIES & FUNCTIONS */}
      <CeremonySection />

      {/* SECTION 3: THANK YOU & BLESSINGS */}
      <ThankYouSection />
    </main>
  );
}

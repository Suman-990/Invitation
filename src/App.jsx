import React, { useRef, useState } from 'react';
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
import InvitationLayer from './components/InvitationLayer';
import useIdleSectionScroll from './components/useIdleSectionScroll';
import './App.css';

const sections = [
  { id: 'hero', View: HeroSection },
  { id: 'together', View: TogetherSection, snap: 'always', uncover: true },
  { id: 'memories', View: MemoriesSection, snap: 'none', uncover: true },
  { id: 'gallery', View: GallerySection, uncover: true },
  { id: 'families', View: FamiliesSection },
  { id: 'countdown', View: CountdownSection, snap: 'always', uncover: true },
  { id: 'venue', View: VenueSection },
  { id: 'rsvp', View: RsvpSection },
  { id: 'blessings', View: BlessingsSection },
  { id: 'thankyou', View: ThankYouSection, uncover: true },
];

export default function App() {
  const [isIntroOpen, setIsIntroOpen] = useState(true);
  const layersRef = useRef(null);
  const isInteractionHeld = useIdleSectionScroll(layersRef, !isIntroOpen);

  return (
    <main className="invitation-app-root">
      {/* Interactive Royal Intro Screen Envelope */}
      <IntroScreen
        isOpen={isIntroOpen}
        onOpen={() => setIsIntroOpen(false)}
      />

      {/* Falling leaves / sakura petals atmospheric background */}
      <FallingLeaves active={!isIntroOpen} />

      <div className="invitation-layers" ref={layersRef}>
        {sections.map(({ id, View, snap, uncover }, index) => (
          <InvitationLayer key={id} id={id} order={sections.length - index} snap={snap} uncover={uncover}>
            <View isActive={!isIntroOpen} isInteractionHeld={isInteractionHeld} />
          </InvitationLayer>
        ))}
      </div>
    </main>
  );
}

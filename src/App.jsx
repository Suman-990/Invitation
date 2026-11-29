import React, { useState, useEffect } from 'react';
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
  const [activeSection, setActiveSection] = useState('01');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY || window.pageYOffset;
      const windowH = window.innerHeight;

      const ceremoniesEl = document.getElementById('ceremonies');
      const thankYouEl = document.getElementById('thankyou');

      if (thankYouEl && scrollPos >= thankYouEl.offsetTop - windowH * 0.45) {
        setActiveSection('03');
      } else if (ceremoniesEl && scrollPos >= ceremoniesEl.offsetTop - windowH * 0.45) {
        setActiveSection('02');
      } else {
        setActiveSection('01');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getNavLabel = () => {
    if (activeSection === '01') return 'Welcome';
    if (activeSection === '02') return 'Ceremonies';
    return 'Thank You';
  };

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

      {/* Vertical Navigation Pill (Matching reference design) */}
      <nav className="vertical-step-nav" aria-label="Page navigation">
        <span className="step-nav-label">
          {getNavLabel()}
        </span>
        <button
          type="button"
          className="step-nav-item step-nav-cover"
          onClick={() => setIsIntroOpen(true)}
          aria-label="Revisit Intro Cover Envelope"
          title="Cover Envelope"
        >
          ✉
        </button>
        <button
          type="button"
          className={`step-nav-item ${activeSection === '01' ? 'active' : ''}`}
          onClick={() => scrollTo('hero')}
          aria-label="Go to Welcome Invitation"
        >
          01
        </button>
        <button
          type="button"
          className={`step-nav-item ${activeSection === '02' ? 'active' : ''}`}
          onClick={() => scrollTo('ceremonies')}
          aria-label="Go to Ceremonies"
        >
          02
        </button>
        <button
          type="button"
          className={`step-nav-item ${activeSection === '03' ? 'active' : ''}`}
          onClick={() => scrollTo('thankyou')}
          aria-label="Go to Thank You section"
        >
          03
        </button>
      </nav>
    </main>
  );
}

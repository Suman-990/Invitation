import React from 'react';
import NightFlowers from './NightFlowers';
import CeremonyCards from './CeremonyCards';
import './CeremonySection.css';

export default function CeremonySection() {
  return (
    <section className="ceremony-section" id="ceremonies">
      {/* Bottom-Left Floral Border Illustration */}
      <img
        src="/floral-corner.png"
        className="ceremony-corner-floral"
        alt="Floral corner border"
        loading="lazy"
      />

      <div className="ceremony-section-inner">
        {/* Left Side: Glowing CSS Blossoming Flowers at Magical Night */}
        <div className="ceremony-left-pane">
          <NightFlowers />
        </div>

        {/* Right Side: Ceremony Function Cards */}
        <div className="ceremony-right-pane">
          <CeremonyCards />
        </div>
      </div>
    </section>
  );
}

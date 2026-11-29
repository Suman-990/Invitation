import React from 'react';
import NightFlowers from './NightFlowers';
import CeremonyCards from './CeremonyCards';
import './CeremonySection.css';

export default function CeremonySection() {
  return (
    <section className="ceremony-section" id="ceremonies">
      {/* Four Floral Corner Border Illustrations */}
      <img
        src="/floral-corner.png"
        className="ceremony-corner-floral ceremony-corner-floral-tl"
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
      <img
        src="/floral-corner.png"
        className="ceremony-corner-floral ceremony-corner-floral-tr"
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
      <img
        src="/floral-corner.png"
        className="ceremony-corner-floral ceremony-corner-floral-bl"
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
      <img
        src="/floral-corner.png"
        className="ceremony-corner-floral ceremony-corner-floral-br"
        alt=""
        aria-hidden="true"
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

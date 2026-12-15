import { useState } from 'react';
import monogram from '../assets/hero/monogram.webp';
import flourish from '../assets/hero/flourish.webp';
import HeroButterflies from './HeroButterflies';
import './ShootingStars.css';
import './HeroSection.css';

const skyStars = [
  [12, 78], [19, 52], [24, 89], [27, 32], [29, 65], [34, 47],
  [37, 76], [39, 24], [42, 56], [44, 87], [48, 36], [53, 26],
  [57, 69], [60, 43], [63, 82], [65, 25], [68, 62], [72, 39],
  [76, 80], [79, 54], [85, 88], [90, 72],
];

export default function HeroSection({ isActive }) {
  const [butterflyReplay, setButterflyReplay] = useState(0);

  return (
    <section className="hero-section" aria-labelledby="hero-title" inert={!isActive}>
      <div className="hero-sky" aria-hidden="true">
        {skyStars.map(([left, top], index) => (
          <span
            key={left}
            className="hero-sky-star"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              '--star-delay': `-${index * 0.73}s`,
            }}
          />
        ))}
        <span className="shooting-star hero-shooting-star" />
        <span className="shooting-star hero-shooting-star hero-shooting-star--second" />
      </div>
      <div className="hero-art hero-canopy" aria-hidden="true" />

      <div className="hero-invitation">
        <div className="hero-monogram" aria-hidden="true">
          <img src={monogram} alt="" />
          <span className="hero-monogram-initials"><span>J</span><small>&amp;</small><span>S</span></span>
        </div>
        <p className="hero-welcome">Welcome to our celebration</p>
        <p className="hero-greeting">Dear Family and Friends</p>
        <p className="hero-message">
          Together with our families, we warmly invite you to celebrate our wedding and share in our joy.
        </p>
        <div className="hero-heart" data-active={isActive}>
          <HeroButterflies key={butterflyReplay} isActive={isActive} />
          <button type="button" className="hero-heart-replay" aria-label="Replay the butterfly animation" onClick={() => setButterflyReplay(count => count + 1)}>
            <svg key={butterflyReplay} className="hero-heart-icon" viewBox="0 0 48 40" aria-hidden="true">
              <path pathLength="1" d="M24 35 C19 29 4 20 4 11 C4 1 17 0 24 9 C31 0 44 1 44 11 C44 20 29 29 24 35 Z" />
            </svg>
          </button>
        </div>
        <h1 className="hero-names" id="hero-title">
          <span>Jenifer Smith</span>
          <small>&amp;</small>
          <span>Stephen Marthin</span>
        </h1>
        <p className="hero-details">
          <time dateTime="2029-07-24T17:00:00-07:00">July 24, 2029 at 5 p.m.</time>
          <span>Red Barn Ranch · Hopland, California</span>
        </p>
        <img className="hero-flourish" src={flourish} alt="" />
        <a className="hero-continue" href="#together">Scroll to continue</a>
      </div>
    </section>
  );
}

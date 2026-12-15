import React, { useId, useLayoutEffect, useRef } from 'react';
import floralPeacock from '../assets/thankyou/peacock-bottom-left.json';
import perchedPeacock from '../assets/thankyou/peacock-top-right.json';
import { getInvitationAnchor } from './InvitationLayer';
import './CornerFlowerMotifs.css';
import './ThankYouSection.css';

function PeacockArt({ position, height, paths }) {
  const goldId = useId();
  const gold = `url(#${goldId})`;

  return (
    <svg
      className={`thankyou-peacock thankyou-peacock--${position}`}
      viewBox={`0 0 736 ${height}`}
      width="736"
      height={height}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={goldId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="736" y2={height}>
          <stop stopColor="#b78138" />
          <stop offset="0.34" stopColor="#edce88" />
          <stop offset="0.56" stopColor="#bc8b45" />
          <stop offset="0.75" stopColor="#e2bb6f" />
          <stop offset="1" stopColor="#98642d" />
        </linearGradient>
      </defs>
      <g fill={gold} fillRule="evenodd" stroke={gold} strokeWidth="2.4" strokeLinejoin="round">
        {paths.map(([delay, duration, outline], index) => (
          <path
            key={index}
            d={outline}
            pathLength="1"
            style={{ '--peacock-draw-delay': `${delay}ms`, '--peacock-draw-duration': `${duration}ms` }}
          />
        ))}
      </g>
    </svg>
  );
}

export default function ThankYouSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const section = sectionRef.current;
    const anchor = getInvitationAnchor(section);
    const viewportRatio = Math.min(1, window.innerHeight / anchor.offsetHeight);
    const enterThreshold = viewportRatio * 0.35;
    const exitThreshold = viewportRatio * 0.05;
    section.dataset.peacockReveal = 'pending';

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (!entry.isIntersecting || entry.intersectionRatio <= exitThreshold) {
        section.dataset.peacockReveal = 'pending';
      } else if (entry.intersectionRatio >= enterThreshold) {
        section.dataset.peacockReveal = 'visible';
      }
    }, { threshold: [0, exitThreshold, enterThreshold] });

    observer.observe(anchor);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="thankyou-section" ref={sectionRef} aria-label="Thank You and Blessings">
      <div className="thankyou-corner-flowers corner-flower-motifs" aria-hidden="true">
        <div className="thankyou-background-pattern" />
      </div>
      {/* Ambient background glow and stardust */}
      <div className="thankyou-ambient-glow" aria-hidden="true" />
      <div className="thankyou-stardust" aria-hidden="true">
        <span className="star star-1" />
        <span className="star star-2" />
        <span className="star star-3" />
        <span className="star star-4" />
      </div>
      <PeacockArt position="top-left" height={1192} paths={floralPeacock} />
      <PeacockArt position="bottom-right" height={962} paths={perchedPeacock} />

      <div className="thankyou-content-card">
        {/* Pre-title */}
        <div className="thankyou-pretitle">WITH HEARTFELT GRATITUDE</div>

        {/* Main Cursive Script Title */}
        <h2 className="thankyou-title">Thank You</h2>

        {/* Romantic Warm Message */}
        <p className="thankyou-message">
          For being a cherished part of our journey, our love story, and our wedding celebrations.
        </p>

        <p className="thankyou-submessage">
          Your warm blessings, love, and laughter fill our hearts with joy as we embark on this sacred lifetime adventure together.
        </p>

        {/* Couple Sign-off */}
        <div className="thankyou-signature">
          <span className="sig-name">Jenifer</span>
          <span className="sig-amp">&</span>
          <span className="sig-name">Stephen</span>
        </div>

        <div className="thankyou-date-tag">
          <span>24 • JULY • 2029</span>
          <span className="tag-dot">•</span>
          <span>RED BARN RANCH</span>
        </div>

        {/* Wedding Monogram / Hashtag */}
        <div className="thankyou-hashtag">#JeniferAndStephen2029</div>

        {/* Back to Top Navigation Action */}
        <button
          type="button"
          onClick={scrollToTop}
          className="thankyou-back-to-top"
          aria-label="Return to top of invitation"
        >
          <span>BACK TO TOP</span>
          <span className="top-arrow">↑</span>
        </button>
      </div>
    </footer>
  );
}

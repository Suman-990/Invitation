import React from 'react';
import './ThankYouSection.css';

export default function ThankYouSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="thankyou-section" id="thankyou" aria-label="Thank You and Blessings">
      {/* Ambient background glow and stardust */}
      <div className="thankyou-ambient-glow" aria-hidden="true" />
      <div className="thankyou-stardust" aria-hidden="true">
        <span className="star star-1" />
        <span className="star star-2" />
        <span className="star star-3" />
        <span className="star star-4" />
      </div>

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

        {/* Ornate Gold Footer Border from ending footer gold border.png */}
        <div className="thankyou-footer-border-wrapper">
          <img
            src="/footer-gold-border.png"
            alt="Golden Ornate Border"
            className="thankyou-gold-footer-border"
          />
        </div>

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

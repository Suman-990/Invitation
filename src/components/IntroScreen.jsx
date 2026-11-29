import React, { useState, useRef, useEffect } from 'react';
import './IntroScreen.css';

export default function IntroScreen({ isOpen, onOpen }) {
  const [isExiting, setIsExiting] = useState(false);
  const [touchDelta, setTouchDelta] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const touchStartY = useRef(0);
  const screenRef = useRef(null);

  // Lock body scroll and intercept wheel/touch events while intro is open
  useEffect(() => {
    if (isOpen) {
      setIsExiting(false);
      setTouchDelta(0);
      setIsDragging(false);

      // Lock page scroll to top so background cannot scroll into Section 2
      const prevBodyOverflow = document.body.style.overflow;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      window.scrollTo(0, 0);

      // Intercept wheel events so scrolling triggers intro exit WITHOUT scrolling page behind
      const handleWindowWheel = (e) => {
        e.preventDefault();
        if (Math.abs(e.deltaY) > 8 || Math.abs(e.deltaX) > 8) {
          triggerOpen();
        }
      };

      const handleWindowKeyDown = (e) => {
        if (['ArrowDown', 'PageDown', ' ', 'Enter', 'ArrowUp'].includes(e.key)) {
          e.preventDefault();
          triggerOpen();
        }
      };

      window.addEventListener('wheel', handleWindowWheel, { passive: false });
      window.addEventListener('keydown', handleWindowKeyDown);

      return () => {
        document.body.style.overflow = prevBodyOverflow;
        document.documentElement.style.overflow = prevHtmlOverflow;
        window.removeEventListener('wheel', handleWindowWheel);
        window.removeEventListener('keydown', handleWindowKeyDown);
      };
    }
  }, [isOpen]);

  // If already closed and not animating, return null
  if (!isOpen && !isExiting) {
    return null;
  }

  const triggerOpen = () => {
    if (isExiting) return;
    setIsExiting(true);
    window.scrollTo(0, 0);
    setTimeout(() => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      window.scrollTo(0, 0);
      onOpen();
    }, 850);
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
    setIsDragging(true);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const currentY = e.touches[0].clientY;
    const diff = currentY - touchStartY.current;
    // Only allow upward drag (negative diff)
    if (diff < 0) {
      setTouchDelta(Math.max(diff, -180));
    } else {
      setTouchDelta(0);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    if (touchDelta < -50) {
      triggerOpen();
    } else {
      setTouchDelta(0);
    }
  };

  // Mouse drag support for desktop
  const handleMouseDown = (e) => {
    touchStartY.current = e.clientY;
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const currentY = e.clientY;
    const diff = currentY - touchStartY.current;
    if (diff < 0) {
      setTouchDelta(Math.max(diff, -180));
    }
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (touchDelta < -40) {
      triggerOpen();
    } else {
      setTouchDelta(0);
    }
  };

  // Wheel listener to open on scroll
  const handleWheel = (e) => {
    if (e.deltaY > 20) {
      triggerOpen();
    }
  };

  const dynamicTransform = isExiting
    ? 'translateY(-100%)'
    : touchDelta !== 0
    ? `translateY(${touchDelta}px)`
    : 'translateY(0)';

  return (
    <div
      ref={screenRef}
      className={`intro-screen-overlay ${isExiting ? 'exiting' : ''} ${isDragging ? 'dragging' : ''}`}
      style={{ transform: dynamicTransform }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onWheel={handleWheel}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
    >
      {/* Subtle sparkling stardust atmospheric particles */}
      <div className="intro-sparkles" aria-hidden="true">
        <span className="sparkle s1" />
        <span className="sparkle s2" />
        <span className="sparkle s3" />
        <span className="sparkle s4" />
        <span className="sparkle s5" />
        <span className="sparkle s6" />
      </div>

      {/* Four Ornate Golden Corners from floral_golden_border.jpeg */}
      <img
        src="/golden-corner.png"
        alt=""
        className="intro-corner intro-corner-tl"
        aria-hidden="true"
      />
      <img
        src="/golden-corner.png"
        alt=""
        className="intro-corner intro-corner-tr"
        aria-hidden="true"
      />
      <img
        src="/golden-corner.png"
        alt=""
        className="intro-corner intro-corner-bl"
        aria-hidden="true"
      />
      <img
        src="/golden-corner.png"
        alt=""
        className="intro-corner intro-corner-br"
        aria-hidden="true"
      />

      {/* Main Center Content */}
      <div className="intro-center-card">
        {/* Pre-title */}
        <div className="intro-family-pretitle">TOGETHER WITH THEIR FAMILIES</div>

        {/* Circular Floral Border Frame with Bride & Groom Inside */}
        <div className="intro-wreath-wrapper">
          {/* Ambient golden halo aura behind wreath */}
          <div className="intro-wreath-halo" />

          {/* Bride & Groom Couple Portrait */}
          <img
            src="/bride-groom.jpeg"
            alt="Jenifer and Stephen"
            className="intro-couple-portrait"
          />

          {/* Circular Floral Wreath Overlay from —Pngtree—circular floral border frame in_21234246.png */}
          <img
            src="/circular-wreath.png"
            alt=""
            className="intro-wreath-frame"
            aria-hidden="true"
          />
        </div>

        {/* Couple Names */}
        <div className="intro-couple-names">
          <span className="intro-name">Jenifer</span>
          <span className="intro-amp">&</span>
          <span className="intro-name">Stephen</span>
        </div>

        {/* Invitation Text */}
        <p className="intro-invitation-text">
          Cordially invite you to celebrate their union of love, laughter, and happily ever after
        </p>

        {/* Date & Venue */}
        <div className="intro-date-venue">
          <span className="intro-date">SATURDAY • 24 JULY 2029</span>
          <span className="intro-separator">|</span>
          <span className="intro-venue">RED BARN RANCH</span>
        </div>

        {/* Interactive Swipe / Tap To Open Action */}
        <div
          className="intro-swipe-container"
          onClick={triggerOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') triggerOpen();
          }}
          aria-label="Swipe or click to open invitation"
        >
          {/* Upward Chevron Arrows */}
          <div className="intro-chevron-arrows">
            <span className="arrow-line a1">‹</span>
            <span className="arrow-line a2">‹</span>
          </div>

          <div className="intro-swipe-btn">
            <span className="intro-swipe-text">SCROLL OR CLICK TO OPEN</span>
            <span className="intro-tap-hint">(swipe up, scroll down, or tap)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

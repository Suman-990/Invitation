import React, { useState, useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import doorFrameImg from '../assets/intro/door-frame.webp';
import doorLeftImg from '../assets/intro/door-left.webp';
import doorRightImg from '../assets/intro/door-right.webp';
import wallLantern from '../assets/intro/wall-lantern.webp';
import gardenUrn from '../assets/intro/garden-urn.webp';
import groundLantern from '../assets/intro/ground-lantern.webp';
import './IntroScreen.css';

export default function IntroScreen({ isOpen, onOpen }) {
  const [isVisible, setIsVisible] = useState(isOpen);
  const [isOpening, setIsOpening] = useState(false);

  const overlayRef = useRef(null);
  const stageRef = useRef(null);
  const leftDoorRef = useRef(null);
  const rightDoorRef = useRef(null);
  const leftShadeRef = useRef(null);
  const rightShadeRef = useRef(null);
  const portalLightRef = useRef(null);
  const raysRef = useRef(null);
  const spillLightRef = useRef(null);
  const enterBloomRef = useRef(null);
  const timelineRef = useRef(null);
  const hasTriggeredRef = useRef(false);

  const triggerOpen = useCallback(() => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;
    setIsOpening(true);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (onOpen) onOpen();
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.45,
        ease: 'power2.out',
        onComplete: () => {
          document.body.style.overflow = '';
          document.documentElement.style.overflow = '';
          setIsVisible(false);
        },
      });
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        window.scrollTo(0, 0);
        setIsVisible(false);
      },
    });
    timelineRef.current = tl;

    // 1. Both wooden door leaves swing inward in 3D perspective
    tl.to(
      leftDoorRef.current,
      {
        rotateY: 84,
        duration: 1.35,
        ease: 'power2.inOut',
      },
      0
    );

    tl.to(
      rightDoorRef.current,
      {
        rotateY: -84,
        duration: 1.35,
        ease: 'power2.inOut',
      },
      0
    );

    tl.to(
      [leftShadeRef.current, rightShadeRef.current],
      {
        opacity: 0.36,
        duration: 1.35,
        ease: 'power2.inOut',
      },
      0
    );

    // 2. Bright radiant light blooms from inside the doorway
    tl.to(
      portalLightRef.current,
      {
        opacity: 1,
        scale: 1.08,
        duration: 1.15,
        ease: 'power2.out',
      },
      0.12
    );

    tl.to(
      raysRef.current,
      {
        opacity: 0.95,
        scale: 1.15,
        duration: 1.25,
        ease: 'power2.out',
      },
      0.18
    );

    tl.to(
      spillLightRef.current,
      {
        opacity: 1,
        scale: 1.12,
        duration: 1.15,
        ease: 'power2.out',
      },
      0.22
    );

    // 3. Camera zoom smoothly toward the center of the open doorway
    tl.to(
      stageRef.current,
      {
        scale: 4.8,
        duration: 1.15,
        ease: 'power3.in',
      },
      1.0
    );

    // 4. Luminous wash peaks as we pass through the doorway, then dissolves into Hero Section
    tl.to(
      enterBloomRef.current,
      {
        opacity: 0.96,
        duration: 0.55,
        ease: 'power2.in',
        onComplete: () => {
          document.body.style.overflow = '';
          document.documentElement.style.overflow = '';
          window.scrollTo(0, 0);
          if (onOpen) onOpen();
        },
      },
      1.55
    );

    tl.to(
      overlayRef.current,
      {
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
      },
      2.1
    );
  }, [onOpen]);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      setIsOpening(false);
      hasTriggeredRef.current = false;

      const prevBodyOverflow = document.body.style.overflow;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      window.scrollTo(0, 0);

      const handleWheel = (e) => {
        e.preventDefault();
        if (Math.abs(e.deltaY) > 12 || Math.abs(e.deltaX) > 12) {
          triggerOpen();
        }
      };

      const handleKeyDown = (e) => {
        if (['Enter', ' ', 'ArrowDown', 'PageDown'].includes(e.key)) {
          e.preventDefault();
          triggerOpen();
        }
      };

      window.addEventListener('wheel', handleWheel, { passive: false });
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = prevBodyOverflow;
        document.documentElement.style.overflow = prevHtmlOverflow;
        window.removeEventListener('wheel', handleWheel);
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, triggerOpen]);

  useEffect(() => {
    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      className={`intro-screen-overlay ${isOpening ? 'is-opening' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Door Entrance"
    >
      {/* Warm twilight atmosphere behind the door */}
      <div className="intro-ambient-backdrop" aria-hidden="true" />

      <div className="intro-garden-path" aria-hidden="true" />
      <div className="intro-garden-border" aria-hidden="true">
        {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map(corner => (
          <span key={corner} className={`intro-garden-corner intro-garden-${corner}`} />
        ))}
      </div>

      <header className="intro-garden-heading">
        <span className="intro-garden-rings" aria-hidden="true" />
        <p>The Wedding of</p>
        <h1>Jenifer &amp; Stephen</h1>
      </header>

      <div className="intro-garden-entrance">
        {['left', 'right'].map(side => (
          <div className={`intro-garden-scenery intro-garden-scenery-${side}`} key={side} aria-hidden="true">
            <span className="intro-garden-butterfly" />
            <img className="intro-garden-wall-lantern" src={wallLantern} alt="" />
            <img className="intro-garden-urn" src={gardenUrn} alt="" />
            <img className="intro-garden-ground-lantern" src={groundLantern} alt="" />
          </div>
        ))}
        <div ref={stageRef} className="intro-door-stage">
          {/* Grounding floor shadow directly under the stone steps */}
          <div className="intro-floor-shadow" aria-hidden="true" />

          {/* Warm light spilling outward onto the frame & steps */}
          <div ref={spillLightRef} className="intro-spill-light" aria-hidden="true" />

          {/* Inside-the-doorway radiant light portal (behind wooden leaves & stone frame) */}
          <div className="intro-doorway-portal-clip" aria-hidden="true">
            <div ref={portalLightRef} className="intro-doorway-portal-glow" />
            <div ref={raysRef} className="intro-doorway-light-rays" />
          </div>

          {/* 3D Perspective Layer for Left & Right Wooden Door Leaves */}
          <div className="intro-door-leaves-perspective">
            <div ref={leftDoorRef} className="intro-door-leaf intro-door-leaf-left">
              <img
                src={doorLeftImg}
                alt=""
                className="intro-door-leaf-img"
                aria-hidden="true"
                decoding="sync"
                draggable={false}
              />
              <div ref={leftShadeRef} className="intro-door-leaf-shade" aria-hidden="true" />
            </div>

            <div ref={rightDoorRef} className="intro-door-leaf intro-door-leaf-right">
              <img
                src={doorRightImg}
                alt=""
                className="intro-door-leaf-img"
                aria-hidden="true"
                decoding="sync"
                draggable={false}
              />
              <div ref={rightShadeRef} className="intro-door-leaf-shade" aria-hidden="true" />
            </div>
          </div>

          {/* Static Stone Arch & Climbing Roses Frame (in front of inward-swinging doors) */}
          <img
            src={doorFrameImg}
            alt="Rose-covered arched wooden entrance door"
            className="intro-door-frame"
            decoding="sync"
            draggable={false}
          />

          {/* Interactive Click/Tap Hitbox over the Wooden Doorway */}
          <button
            type="button"
            className="intro-door-hitbox"
            onClick={triggerOpen}
            disabled={isOpening}
            aria-label="Open the door to view the wedding invitation"
          >
            <span className="intro-seam-shimmer" aria-hidden="true" />
          </button>
        </div>
      </div>

      <button type="button" className="intro-garden-enter" onClick={triggerOpen} disabled={isOpening}>
        Tap the Door to Enter
      </button>

      {/* Luminous transition bloom as camera enters the doorway */}
      <div ref={enterBloomRef} className="intro-enter-bloom" aria-hidden="true" />
    </div>
  );
}

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import envLining from '../assets/rsvp/rsvp-envelope-lining.webp';
import envFlapOpen from '../assets/rsvp/rsvp-envelope-flap-open.webp';
import envFlapClosed from '../assets/rsvp/rsvp-envelope-flap-closed.webp';
import envPocket from '../assets/rsvp/rsvp-envelope-pocket.webp';
import cardInviteBg from '../assets/rsvp/rsvp-card-invite.webp';
import cardAcceptedBg from '../assets/rsvp/rsvp-card-accepted.webp';
import dividerTop from '../assets/rsvp/rsvp-divider-top.webp';
import dividerLine from '../assets/rsvp/rsvp-divider-line.webp';
import cornerLeft from '../assets/rsvp/rsvp-corner-left.webp';
import cornerRight from '../assets/rsvp/rsvp-corner-right.webp';
import doveMotion from '../assets/blessings/dove-motion.webp';
import doveStill from '../assets/blessings/dove-still.webp';
import RsvpAcceptCelebration from './RsvpAcceptCelebration';
import { getInvitationAnchor } from './InvitationLayer';
import './CornerFlowerMotifs.css';
import './GoldLightSweep.css';
import './RsvpSection.css';

function GuestsIcon() {
  return (
    <svg className="rsvp-field-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3.5 18.5c0-2.7 2.4-4.5 5.5-4.5s5.5 1.8 5.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="16.5" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 14.3c2.2.3 4 1.7 4 3.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function FoodIcon() {
  return (
    <svg className="rsvp-field-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 3v7a2.5 2.5 0 0 0 5 0V3M9.5 3v18M17 3v18M17 3c2 1.8 2.5 5 2 8h-2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrivalIcon() {
  return (
    <svg className="rsvp-field-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 7.5v4.8l3.2 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg className="rsvp-field-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 20 17H9l-4.5 3.5V17H4a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 4 5.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M7.5 10h9M7.5 13h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg className="rsvp-btn-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.5 3.8 3.6 10.7l7.2 2.5 2.5 7.2 7.2-16.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg className="rsvp-btn-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 20.4s-7.4-4.7-9.2-9C1.5 8.1 3.7 4.8 7 4.8c2 0 3.7 1.1 5 2.8 1.3-1.7 3-2.8 5-2.8 3.3 0 5.5 3.3 4.2 6.6-1.8 4.3-9.2 9-9.2 9Z" />
    </svg>
  );
}

export default function RsvpSection({ isActive = true }) {
  const sectionRef = useRef(null);
  const flightRigRef = useRef(null);
  const envelopeRef = useRef(null);
  const doveRef = useRef(null);
  const sealGlowRef = useRef(null);
  const flapClosedRef = useRef(null);
  const flapOpenRef = useRef(null);
  const pocketClipRef = useRef(null);
  const cardSlotRef = useRef(null);
  const headerRef = useRef(null);
  const returnStageRef = useRef(null);
  const returnCardRef = useRef(null);
  const returnDoveRef = useRef(null);
  const hasEnteredRef = useRef(false);
  const timelineRef = useRef(null);
  const acceptTimelineRef = useRef(null);
  const formOpenTimelineRef = useRef(null);
  const sendTimelineRef = useRef(null);
  const returnTimelineRef = useRef(null);
  const shouldDeliverReturnRef = useRef(false);
  const shouldOpenFormFromEnvelopeRef = useRef(false);

  const [envPhase, setEnvPhase] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'opened'
      : 'closed'
  );
  const [viewMode, setViewMode] = useState('invite'); // 'invite' | 'accepting' | 'celebrating' | 'accepted' | 'sending' | 'submitted'
  const [deliveredByDove, setDeliveredByDove] = useState(false);
  const viewModeRef = useRef(viewMode);
  viewModeRef.current = viewMode;
  const [guestCount, setGuestCount] = useState('2');
  const [foodPreference, setFoodPreference] = useState('');
  const [arrivalTime, setArrivalTime] = useState('');
  const [wishes, setWishes] = useState('');

  useEffect(() => {
    if (!isActive) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      setEnvPhase('opened');
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    function resetClosedState() {
      timelineRef.current?.kill();
      timelineRef.current = null;
      setEnvPhase('closed');
      if (flapClosedRef.current) {
        gsap.set(flapClosedRef.current, { transformPerspective: 1100, rotateX: 0, opacity: 1 });
      }
      if (flapOpenRef.current) {
        gsap.set(flapOpenRef.current, { transformPerspective: 1100, rotateX: -90, opacity: 0 });
      }
      if (pocketClipRef.current) {
        gsap.set(pocketClipRef.current, { zIndex: 2, overflow: 'hidden', pointerEvents: 'none' });
      }
      if (cardSlotRef.current) {
        gsap.set(cardSlotRef.current, { yPercent: 36, scale: 0.72, opacity: 0 });
      }
      if (headerRef.current) {
        gsap.set(headerRef.current, { opacity: 0, y: 12 });
      }
    }

    function playEnvelopeOpening() {
      timelineRef.current?.kill();
      setEnvPhase('opening');

      const flapClosed = flapClosedRef.current;
      const flapOpen = flapOpenRef.current;
      const pocketClip = pocketClipRef.current;
      const cardSlot = cardSlotRef.current;
      const header = headerRef.current;
      if (!flapClosed || !flapOpen || !pocketClip || !cardSlot) return;

      gsap.set(flapClosed, { transformPerspective: 1100, rotateX: 0, opacity: 1, transformOrigin: 'center top' });
      gsap.set(flapOpen, { transformPerspective: 1100, rotateX: -90, opacity: 0, transformOrigin: 'center bottom' });
      gsap.set(pocketClip, { zIndex: 2, overflow: 'hidden', pointerEvents: 'none' });
      gsap.set(cardSlot, { yPercent: 36, scale: 0.72, opacity: 0 });
      if (header) gsap.set(header, { opacity: 0, y: 12 });

      const tl = gsap.timeline({
        onComplete: () => {
          setEnvPhase('opened');
        },
      });
      timelineRef.current = tl;

      // 1. Envelope top flap flips open in 3D, swapping at 90deg to the open inner-lined flap
      tl.to(flapClosed, {
        rotateX: 90,
        duration: 0.38,
        ease: 'power2.in',
      }, 0.15);

      tl.set(flapClosed, { opacity: 0 }, 0.53);
      tl.set(flapOpen, { opacity: 1 }, 0.51);

      tl.to(flapOpen, {
        rotateX: 0,
        duration: 0.4,
        ease: 'power2.out',
      }, 0.51);

      // 2. Invitation card becomes visible inside the pocket (z-index 2 behind pocket z-index 3) and slides UP out
      tl.set(cardSlot, { opacity: 1 }, 0.52);
      tl.to(cardSlot, {
        yPercent: -72,
        scale: 0.88,
        duration: 0.72,
        ease: 'power2.out',
      }, 0.82);

      // 3. Card clears the front pocket, elevates to z-index 5, and settles on top of the open envelope
      tl.set(pocketClip, { zIndex: 5, overflow: 'visible', pointerEvents: 'auto' }, 1.54);
      tl.to(cardSlot, {
        yPercent: 0,
        scale: 1,
        duration: 0.62,
        ease: 'power3.out',
      }, 1.54);

      if (header) {
        tl.to(header, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
        }, 1.68);
      }
    }

    resetClosedState();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          if (!hasEnteredRef.current) {
            hasEnteredRef.current = true;
            if (viewModeRef.current === 'invite') {
              playEnvelopeOpening();
            } else {
              setEnvPhase('opened');
            }
          }
        } else if (!entry.isIntersecting || entry.intersectionRatio < 0.05) {
          if (hasEnteredRef.current) {
            hasEnteredRef.current = false;
            if (viewModeRef.current === 'invite') {
              resetClosedState();
            }
          }
        }
      },
      { threshold: [0.05, 0.35] },
    );

    observer.observe(getInvitationAnchor(section));
    return () => {
      observer.disconnect();
      timelineRef.current?.kill();
      acceptTimelineRef.current?.kill();
      formOpenTimelineRef.current?.kill();
      sendTimelineRef.current?.kill();
      returnTimelineRef.current?.kill();
    };
  }, [isActive]);

  // Step A after Accept: tuck invitation card back into envelope, close flap, and fade out top header text
  useLayoutEffect(() => {
    if (viewMode !== 'accepting') return undefined;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const flapClosed = flapClosedRef.current;
    const flapOpen = flapOpenRef.current;
    const pocketClip = pocketClipRef.current;
    const cardSlot = cardSlotRef.current;
    const header = headerRef.current;
    const sealGlow = sealGlowRef.current;

    if (reducedMotion || !flapClosed || !flapOpen || !pocketClip || !cardSlot) {
      shouldOpenFormFromEnvelopeRef.current = false;
      setEnvPhase('opened');
      setViewMode('accepted');
      return undefined;
    }

    timelineRef.current?.kill();
    acceptTimelineRef.current?.kill();
    formOpenTimelineRef.current?.kill();

    gsap.set(flapClosed, { transformPerspective: 1100, rotateX: 90, opacity: 0, transformOrigin: 'center top' });
    gsap.set(flapOpen, { transformPerspective: 1100, rotateX: 0, opacity: 1, transformOrigin: 'center bottom' });
    gsap.set(pocketClip, { zIndex: 5, overflow: 'visible', pointerEvents: 'none' });
    gsap.set(cardSlot, { yPercent: 0, scale: 1, opacity: 1 });
    if (sealGlow) gsap.set(sealGlow, { opacity: 0, scale: 0.7 });
    if (header) gsap.set(header, { opacity: 1, y: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        setEnvPhase('closed');
        setViewMode('celebrating');
      },
    });
    acceptTimelineRef.current = tl;

    // 1. Lift the invitation card back to the pocket mouth
    tl.to(cardSlot, {
      yPercent: -72,
      scale: 0.86,
      duration: 0.46,
      ease: 'power2.inOut',
    }, 0.02);

    // 2. Tuck card behind the front pocket and slide down inside
    tl.set(pocketClip, { zIndex: 2, overflow: 'hidden' }, 0.48);
    tl.to(cardSlot, {
      yPercent: 36,
      scale: 0.7,
      duration: 0.48,
      ease: 'power2.in',
    }, 0.48);
    tl.to(cardSlot, {
      opacity: 0,
      duration: 0.2,
      ease: 'power1.in',
    }, 0.76);

    // 3. Fold the envelope flap closed and softly shimmer the wax seal
    tl.to(flapOpen, {
      rotateX: -90,
      duration: 0.28,
      ease: 'power2.in',
    }, 0.84);
    tl.set(flapOpen, { opacity: 0 }, 1.12);
    tl.set(flapClosed, { opacity: 1 }, 1.1);
    tl.to(flapClosed, {
      rotateX: 0,
      duration: 0.3,
      ease: 'power2.out',
    }, 1.1);

    // 4. Fade away the text above the envelope so it clears right as the flap closes
    if (header) {
      tl.to(header, {
        opacity: 0,
        y: -14,
        duration: 0.52,
        ease: 'power2.inOut',
      }, 0.74);
    }

    if (sealGlow) {
      tl.to(sealGlow, {
        opacity: 0.85,
        scale: 1.3,
        duration: 0.14,
        ease: 'power2.out',
      }, 1.2);
      tl.to(sealGlow, {
        opacity: 0,
        scale: 1.6,
        duration: 0.14,
        ease: 'power2.out',
      }, 1.32);
    }

    return () => {
      tl.kill();
    };
  }, [viewMode]);

  // Step C after Celebration: reopen the closed envelope and emerge the RSVP form card the same way
  useLayoutEffect(() => {
    if (viewMode !== 'accepted') return undefined;

    const flapClosed = flapClosedRef.current;
    const flapOpen = flapOpenRef.current;
    const pocketClip = pocketClipRef.current;
    const cardSlot = cardSlotRef.current;
    if (!flapClosed || !flapOpen || !pocketClip || !cardSlot) return undefined;

    const shouldAnimateFromEnvelope = shouldOpenFormFromEnvelopeRef.current;
    shouldOpenFormFromEnvelopeRef.current = false;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    formOpenTimelineRef.current?.kill();

    if (!shouldAnimateFromEnvelope || reducedMotion) {
      setEnvPhase('opened');
      gsap.set(flapClosed, { transformPerspective: 1100, rotateX: 90, opacity: 0 });
      gsap.set(flapOpen, { transformPerspective: 1100, rotateX: 0, opacity: 1 });
      gsap.set(pocketClip, { zIndex: 5, overflow: 'visible', pointerEvents: 'auto' });
      gsap.set(cardSlot, { yPercent: 0, scale: 1, opacity: 1 });
      return undefined;
    }

    setEnvPhase('opening');
    gsap.set(flapClosed, { transformPerspective: 1100, rotateX: 0, opacity: 1, transformOrigin: 'center top' });
    gsap.set(flapOpen, { transformPerspective: 1100, rotateX: -90, opacity: 0, transformOrigin: 'center bottom' });
    gsap.set(pocketClip, { zIndex: 2, overflow: 'hidden', pointerEvents: 'none' });
    gsap.set(cardSlot, { yPercent: 28, scale: 0.45, opacity: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        setEnvPhase('opened');
      },
    });
    formOpenTimelineRef.current = tl;

    // 1. Open the sealed envelope flap
    tl.to(flapClosed, {
      rotateX: 90,
      duration: 0.36,
      ease: 'power2.in',
    }, 0.08);
    tl.set(flapClosed, { opacity: 0 }, 0.44);
    tl.set(flapOpen, { opacity: 1 }, 0.42);
    tl.to(flapOpen, {
      rotateX: 0,
      duration: 0.38,
      ease: 'power2.out',
    }, 0.42);

    // 2. Reveal the RSVP form card inside the pocket and slide it UP out of the pocket
    tl.set(cardSlot, { opacity: 1 }, 0.44);
    tl.to(cardSlot, {
      yPercent: -52,
      scale: 0.68,
      duration: 0.68,
      ease: 'power2.out',
    }, 0.72);

    // 3. Elevate above the front pocket and settle at full readable scale
    tl.set(pocketClip, { zIndex: 5, overflow: 'visible', pointerEvents: 'auto' }, 1.4);
    tl.to(cardSlot, {
      yPercent: 0,
      scale: 1,
      duration: 0.62,
      ease: 'power3.out',
    }, 1.4);

    return () => {
      tl.kill();
    };
  }, [viewMode]);

  useLayoutEffect(() => {
    if (viewMode !== 'sending') return undefined;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      shouldDeliverReturnRef.current = false;
      setDeliveredByDove(false);
      setViewMode('submitted');
      return undefined;
    }

    const flightRig = flightRigRef.current;
    const envelope = envelopeRef.current;
    const dove = doveRef.current;
    const sealGlow = sealGlowRef.current;
    const flapClosed = flapClosedRef.current;
    const flapOpen = flapOpenRef.current;
    const pocketClip = pocketClipRef.current;
    const cardSlot = cardSlotRef.current;
    if (!flightRig || !envelope || !dove || !flapClosed || !flapOpen || !pocketClip || !cardSlot) {
      shouldDeliverReturnRef.current = false;
      setDeliveredByDove(false);
      setViewMode('submitted');
      return undefined;
    }

    timelineRef.current?.kill();
    sendTimelineRef.current?.kill();
    returnTimelineRef.current?.kill();

    // Start in the exact opened state (reverse target of playEnvelopeOpening)
    gsap.set(flightRig, { x: 0, y: 0, rotation: 0, opacity: 1 });
    gsap.set(envelope, { scale: 1, rotation: 0, transformOrigin: '50% 38.5%' });
    gsap.set(dove, { x: '-58vw', y: '-18vh', scale: 0.84, rotation: 8, opacity: 0 });
    if (sealGlow) gsap.set(sealGlow, { opacity: 0, scale: 0.7 });
    gsap.set(flapClosed, { transformPerspective: 1100, rotateX: 90, opacity: 0, transformOrigin: 'center top' });
    gsap.set(flapOpen, { transformPerspective: 1100, rotateX: 0, opacity: 1, transformOrigin: 'center bottom' });
    gsap.set(pocketClip, { zIndex: 5, overflow: 'visible', pointerEvents: 'none' });
    gsap.set(cardSlot, { yPercent: 0, scale: 1, opacity: 1 });

    const tl = gsap.timeline({
      onComplete: () => {
        shouldDeliverReturnRef.current = true;
        setDeliveredByDove(true);
        setViewMode('submitted');
      },
    });
    sendTimelineRef.current = tl;

    // 1. Reverse Step 3: Card lifts off the front of the open envelope to the pocket mouth
    tl.to(
      cardSlot,
      {
        yPercent: -72,
        scale: 0.88,
        duration: 0.62,
        ease: 'power2.inOut',
      },
      0.16,
    );

    // 2. Tuck card behind the front pocket (z-index 2 behind pocket z-index 3) and slide down inside
    tl.set(pocketClip, { zIndex: 2, overflow: 'hidden' }, 0.78);
    tl.to(
      cardSlot,
      {
        yPercent: 36,
        scale: 0.72,
        duration: 0.64,
        ease: 'power2.in',
      },
      0.78,
    );
    tl.to(
      cardSlot,
      {
        opacity: 0,
        duration: 0.22,
        ease: 'power1.in',
      },
      1.2,
    );

    // 3. Reverse Step 1: Open flap folds down and seals with the golden wax seal
    tl.to(
      flapOpen,
      {
        rotateX: -90,
        duration: 0.32,
        ease: 'power2.in',
      },
      1.22,
    );
    tl.set(flapOpen, { opacity: 0 }, 1.54);
    tl.set(flapClosed, { opacity: 1 }, 1.52);
    tl.to(
      flapClosed,
      {
        rotateX: 0,
        duration: 0.34,
        ease: 'power2.out',
      },
      1.52,
    );

    if (sealGlow) {
      tl.to(
        sealGlow,
        {
          opacity: 0.9,
          scale: 1.35,
          duration: 0.22,
          ease: 'power2.out',
        },
        1.82,
      );
      tl.to(
        sealGlow,
        {
          opacity: 0,
          scale: 1.7,
          duration: 0.35,
          ease: 'power2.out',
        },
        2.04,
      );
    }

    // 4. Dove flies in from the left side of the screen down to clutch the sealed envelope
    tl.to(
      dove,
      {
        opacity: 1,
        duration: 0.24,
        ease: 'power1.out',
      },
      1.8,
    );
    tl.to(
      dove,
      {
        x: 0,
        y: 0,
        scale: 1,
        rotation: -3,
        duration: 0.85,
        ease: 'power2.out',
      },
      1.8,
    );

    // 5. Dove lifts the envelope into flight and carries it smoothly off to the right side of the screen
    tl.to(
      envelope,
      {
        scale: 0.45,
        rotation: -8,
        duration: 0.48,
        ease: 'power2.inOut',
      },
      2.62,
    );
    tl.to(
      dove,
      {
        rotation: 5,
        duration: 0.36,
        ease: 'power2.inOut',
      },
      2.62,
    );
    tl.to(
      flightRig,
      {
        y: -26,
        duration: 0.42,
        ease: 'power2.out',
      },
      2.66,
    );
    tl.to(
      flightRig,
      {
        x: '68vw',
        y: '-24vh',
        rotation: -3,
        duration: 1.35,
        ease: 'power2.in',
      },
      2.98,
    );
    tl.to(
      flightRig,
      {
        opacity: 0,
        duration: 0.25,
        ease: 'power1.in',
      },
      4.1,
    );

    return () => {
      tl.kill();
    };
  }, [viewMode]);

  useLayoutEffect(() => {
    if (viewMode !== 'submitted' || !shouldDeliverReturnRef.current) return undefined;
    shouldDeliverReturnRef.current = false;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stage = returnStageRef.current;
    const card = returnCardRef.current;
    const dove = returnDoveRef.current;

    if (reducedMotion || !stage || !card || !dove) {
      return undefined;
    }

    returnTimelineRef.current?.kill();

    // Dove flies back in from the right holding the small Thank You card in the middle
    gsap.set(stage, { x: '64vw', y: '-12vh', rotation: 5, opacity: 0 });
    gsap.set(card, { scale: 0.34, rotation: 5, transformOrigin: '50% 50%', pointerEvents: 'none' });
    gsap.set(dove, { x: 0, y: 0, scale: 1, rotation: -3, autoAlpha: 1 });

    const tl = gsap.timeline();
    returnTimelineRef.current = tl;

    // 1. Swoop in from the right toward the middle while the card stays small
    tl.to(
      stage,
      {
        opacity: 1,
        duration: 0.22,
        ease: 'power1.out',
      },
      0,
    );
    tl.to(
      stage,
      {
        x: 0,
        y: 0,
        rotation: 0,
        duration: 1.0,
        ease: 'power2.out',
      },
      0,
    );
    tl.to(
      card,
      {
        rotation: 0,
        duration: 0.62,
        ease: 'power2.out',
      },
      0.38,
    );

    // 2. Dove releases the small card in the middle and flies completely off to the left
    tl.to(
      dove,
      {
        x: '-68vw',
        y: '-22vh',
        scale: 0.85,
        rotation: 6,
        duration: 0.95,
        ease: 'power2.in',
      },
      1.02,
    );
    tl.to(
      dove,
      {
        autoAlpha: 0,
        duration: 0.22,
        ease: 'power1.in',
      },
      1.75,
    );

    // 3. Only after the dove has cleared the card and exited left, zoom the card up to full size
    tl.to(
      card,
      {
        scale: 1,
        duration: 0.68,
        ease: 'power3.out',
      },
      1.95,
    );
    tl.set(card, { pointerEvents: 'auto' }, 2.55);

    return () => {
      tl.kill();
    };
  }, [viewMode]);

  function handleAccept() {
    if (viewModeRef.current !== 'invite') return;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setDeliveredByDove(false);
    shouldOpenFormFromEnvelopeRef.current = false;
    if (reducedMotion) {
      setEnvPhase('opened');
      setViewMode('accepted');
      return;
    }
    setViewMode('accepting');
  }

  function handleCelebrationComplete() {
    shouldOpenFormFromEnvelopeRef.current = true;
    setViewMode((current) => (current === 'celebrating' ? 'accepted' : current));
  }

  function handleSubmitDetails(event) {
    event.preventDefault();
    shouldOpenFormFromEnvelopeRef.current = false;
    setDeliveredByDove(false);
    setEnvPhase('opened');
    setViewMode('sending');
  }

  function handleResetToInvite() {
    acceptTimelineRef.current?.kill();
    formOpenTimelineRef.current?.kill();
    sendTimelineRef.current?.kill();
    returnTimelineRef.current?.kill();
    shouldDeliverReturnRef.current = false;
    shouldOpenFormFromEnvelopeRef.current = false;
    setDeliveredByDove(false);
    hasEnteredRef.current = true;
    setViewMode('invite');
    setEnvPhase('opened');
    requestAnimationFrame(() => {
      if (flightRigRef.current) {
        gsap.set(flightRigRef.current, { x: 0, y: 0, rotation: 0, opacity: 1 });
      }
      if (envelopeRef.current) {
        gsap.set(envelopeRef.current, { scale: 1, rotation: 0 });
      }
      if (pocketClipRef.current) {
        gsap.set(pocketClipRef.current, { zIndex: 5, overflow: 'visible', pointerEvents: 'auto' });
      }
      if (cardSlotRef.current) {
        gsap.set(cardSlotRef.current, { yPercent: 0, scale: 1, opacity: 1 });
      }
      if (flapClosedRef.current) {
        gsap.set(flapClosedRef.current, { opacity: 0 });
      }
      if (flapOpenRef.current) {
        gsap.set(flapOpenRef.current, { rotateX: 0, opacity: 1 });
      }
      if (headerRef.current) {
        gsap.set(headerRef.current, { opacity: 1, y: 0 });
      }
    });
  }

  const showEnvelopeStage = viewMode !== 'submitted';
  const keepHeaderPlaceholder = showEnvelopeStage;
  const isHeaderHidden = viewMode === 'celebrating' || viewMode === 'accepted' || viewMode === 'sending';

  return (
    <section
      ref={sectionRef}
      className="rsvp-section corner-flower-motifs"
      aria-labelledby="rsvp-title"
      data-env-phase={envPhase}
      data-view={viewMode}
    >
      <div className="rsvp-background-pattern" aria-hidden="true" />
      <img className="rsvp-corner rsvp-corner--tl" src={cornerLeft} alt="" aria-hidden="true" />
      <img className="rsvp-corner rsvp-corner--tr" src={cornerRight} alt="" aria-hidden="true" />
      <img className="rsvp-corner rsvp-corner--bl" src={cornerLeft} alt="" aria-hidden="true" />
      <img className="rsvp-corner rsvp-corner--br" src={cornerRight} alt="" aria-hidden="true" />

      <div className="rsvp-container">
        {keepHeaderPlaceholder && (
          <header
            className={`rsvp-header${isHeaderHidden ? ' rsvp-header--hidden' : ''}`}
            ref={headerRef}
            aria-hidden={isHeaderHidden || undefined}
          >
            <img className="rsvp-header-ornament" src={dividerTop} alt="" width="302" height="46" aria-hidden="true" />
            <p className="rsvp-eyebrow">Kindly Respond</p>
            <h2 className="rsvp-title" id="rsvp-title">RSVP</h2>
            <img className="rsvp-header-line" src={dividerLine} alt="" width="252" height="21" aria-hidden="true" />
            <p className="rsvp-subtitle">
              Your presence will make our celebration even more special. Please let us know if you can attend.
            </p>
          </header>
        )}

        {viewMode === 'celebrating' && (
          <div className="rsvp-celebration-overlay">
            <RsvpAcceptCelebration onComplete={handleCelebrationComplete} />
          </div>
        )}

        {showEnvelopeStage && (
          <div className="rsvp-envelope-stage">
            <div ref={flightRigRef} className="rsvp-flight-rig">
              {viewMode === 'sending' && (
                <div ref={doveRef} className="rsvp-dove-actor" aria-hidden="true">
                  <picture>
                    <source media="(prefers-reduced-motion: no-preference)" srcSet={doveMotion} />
                    <img className="rsvp-dove-img" src={doveStill} alt="" width="480" height="512" />
                  </picture>
                </div>
              )}

              <div ref={envelopeRef} className="rsvp-envelope">
                <img className="rsvp-env-lining" src={envLining} alt="" width="318" height="232" aria-hidden="true" />
                <img ref={flapOpenRef} className="rsvp-env-flap-open" src={envFlapOpen} alt="" width="318" height="140" aria-hidden="true" />

                <div ref={pocketClipRef} className="rsvp-pocket-clip">
                  <div className={`rsvp-card-center${viewMode === 'accepted' ? ' rsvp-card-center--accepted' : ''}`}>
                    <div ref={cardSlotRef} className="rsvp-card-slot">
                    {(viewMode === 'invite' || viewMode === 'accepting' || viewMode === 'celebrating') && (
                      <div className="rsvp-card rsvp-card--invite" aria-hidden={viewMode !== 'invite' || undefined}>
                        <img className="rsvp-card-art" src={cardInviteBg} alt="" width="326" height="427" aria-hidden="true" />

                        <div className="rsvp-card-content">
                          <p className="rsvp-card-kicker">A Personal Invitation</p>
                          <h3 className="rsvp-card-salutation">Dear Family &amp; Friends</h3>
                          <p className="rsvp-card-message">
                            We cordially invite you to grace the occasion with your presence, blessings and love as we begin this new chapter together.
                          </p>

                          <div className="rsvp-card-actions">
                            <button
                              type="button"
                              className="rsvp-pill-btn rsvp-pill-btn--gold rsvp-pill-btn--accept gold-light-sweep"
                              onClick={handleAccept}
                              disabled={viewMode !== 'invite'}
                            >
                              <HeartIcon />
                              <span>Joyfully Accept</span>
                            </button>
                          </div>
                        </div>

                        <div className="rsvp-card-signoff">
                          <span className="rsvp-signoff-with">With love,</span>
                          <span className="rsvp-signoff-names">Jenifer &amp; Stephen</span>
                        </div>
                      </div>
                    )}

                    {viewMode === 'accepted' && (
                      <div className="rsvp-card rsvp-card--accepted" role="region" aria-labelledby="rsvp-accepted-title">
                        <img className="rsvp-card-art" src={cardAcceptedBg} alt="" width="331" height="469" aria-hidden="true" />
                        <div className="rsvp-accepted-content">
                          <h2 className="rsvp-accepted-title" id="rsvp-accepted-title">Your Presence Is Our Gift</h2>
                          <span className="rsvp-diamond-sep" aria-hidden="true" />
                          <p className="rsvp-accepted-copy">
                            Dear <strong>Family &amp; Friends</strong>, thank you for accepting our invitation. We look forward to celebrating this joyful occasion with you!
                          </p>
                          <span className="rsvp-confirmed-pill">✓ Confirmed Guest</span>

                          <div className="rsvp-form-divider">
                            <span aria-hidden="true" />
                            <span id="rsvp-form-heading">A Few Details For The Hosts</span>
                            <span aria-hidden="true" />
                          </div>

                          <form className="rsvp-form" onSubmit={handleSubmitDetails}>
                            <div
                              className="rsvp-form-fields"
                              role="group"
                              aria-labelledby="rsvp-form-heading"
                              tabIndex={0}
                            >
                              <label className="rsvp-field">
                                <span className="rsvp-field-icon-wrap"><GuestsIcon /></span>
                                <span className="rsvp-field-main">
                                  <span className="rsvp-field-label">How many guests are you coming with?</span>
                                  <input
                                    className="rsvp-input"
                                    type="number"
                                    min="1"
                                    max="12"
                                    value={guestCount}
                                    onChange={e => setGuestCount(e.target.value)}
                                    required
                                  />
                                </span>
                              </label>

                              <label className="rsvp-field">
                                <span className="rsvp-field-icon-wrap"><FoodIcon /></span>
                                <span className="rsvp-field-main">
                                  <span className="rsvp-field-label">Food preference</span>
                                  <select
                                    className="rsvp-select"
                                    value={foodPreference}
                                    onChange={e => setFoodPreference(e.target.value)}
                                  >
                                    <option value="">Select an option</option>
                                    <option value="Vegetarian">Vegetarian</option>
                                    <option value="Non-Vegetarian">Non-Vegetarian</option>
                                    <option value="Vegan">Vegan</option>
                                    <option value="Gluten-Free">Gluten-Free</option>
                                  </select>
                                </span>
                              </label>

                              <label className="rsvp-field">
                                <span className="rsvp-field-icon-wrap"><ArrivalIcon /></span>
                                <span className="rsvp-field-main">
                                  <span className="rsvp-field-label">When will you arrive?</span>
                                  <select
                                    className="rsvp-select"
                                    value={arrivalTime}
                                    onChange={e => setArrivalTime(e.target.value)}
                                  >
                                    <option value="">Select an option</option>
                                    <option value="July 23 Evening">Monday, 23 July (Evening)</option>
                                    <option value="July 24 Morning">Tuesday, 24 July (Morning)</option>
                                    <option value="July 24 Afternoon">Tuesday, 24 July (Afternoon — Before Ceremony)</option>
                                  </select>
                                </span>
                              </label>

                              <label className="rsvp-field rsvp-field--textarea">
                                <span className="rsvp-field-icon-wrap"><MessageIcon /></span>
                                <span className="rsvp-field-main">
                                  <span className="rsvp-field-label">A message for the couple</span>
                                  <textarea
                                    className="rsvp-textarea"
                                    rows="3"
                                    placeholder="Your wishes..."
                                    value={wishes}
                                    onChange={e => setWishes(e.target.value)}
                                  />
                                </span>
                              </label>
                            </div>

                            <div className="rsvp-form-actions">
                              <button type="submit" className="rsvp-pill-btn rsvp-pill-btn--gold">
                                <SendIcon />
                                <span>Submit RSVP Details</span>
                              </button>
                              <button type="button" className="rsvp-pill-btn rsvp-pill-btn--cream" onClick={handleResetToInvite}>
                                <span>Cancel</span>
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    )}

                    {viewMode === 'sending' && (
                      <div className="rsvp-card rsvp-card--invite rsvp-card--sending-letter" aria-hidden="true">
                        <img className="rsvp-card-art" src={cardInviteBg} alt="" width="326" height="427" />
                        <div className="rsvp-card-content">
                          <p className="rsvp-card-kicker">RSVP Confirmed</p>
                          <h3 className="rsvp-card-salutation">With Joyful Hearts</h3>
                          <p className="rsvp-card-message">
                            {guestCount || 1} {Number(guestCount) === 1 ? 'Guest' : 'Guests'} attending
                            {foodPreference ? ` • ${foodPreference}` : ''}
                            {arrivalTime ? ` • ${arrivalTime}` : ''}
                          </p>
                          <span className="rsvp-confirmed-pill">✓ Sealed For Delivery</span>
                        </div>
                        <div className="rsvp-card-signoff">
                          <span className="rsvp-signoff-with">For</span>
                          <span className="rsvp-signoff-names">Jenifer &amp; Stephen</span>
                        </div>
                      </div>
                    )}
                    </div>
                  </div>
                </div>

                <img className="rsvp-env-pocket" src={envPocket} alt="" width="318" height="232" aria-hidden="true" />
                <div ref={flapClosedRef} className="rsvp-env-flap-closed-wrap" aria-hidden="true">
                  <img className="rsvp-env-flap-closed" src={envFlapClosed} alt="" width="324" height="195" />
                  <span className="rsvp-seal-monogram rsvp-seal-monogram--flap">J&amp;S</span>
                  <span ref={sealGlowRef} className="rsvp-seal-glow" />
                </div>
              </div>
            </div>
          </div>
        )}

        {viewMode === 'submitted' && (
          <div ref={returnStageRef} className="rsvp-submitted-stage">
            {deliveredByDove && (
              <div ref={returnDoveRef} className="rsvp-dove-actor rsvp-dove-actor--return" aria-hidden="true">
                <picture>
                  <source media="(prefers-reduced-motion: no-preference)" srcSet={doveMotion} />
                  <img className="rsvp-dove-img rsvp-dove-img--return" src={doveStill} alt="" width="480" height="512" />
                </picture>
              </div>
            )}

            <div
              ref={returnCardRef}
              className="rsvp-card rsvp-card--accepted"
              data-delivering={deliveredByDove}
              role="status"
            >
              <img className="rsvp-card-art" src={cardAcceptedBg} alt="" width="331" height="469" aria-hidden="true" />
              <div className="rsvp-accepted-content rsvp-status-content">
                <h2 className="rsvp-accepted-title">Thank You So Much!</h2>
                <span className="rsvp-diamond-sep" aria-hidden="true" />
                <p className="rsvp-accepted-copy">
                  Your RSVP details have been noted. We cannot wait to celebrate with you at <strong>Red Barn Ranch</strong>!
                </p>
                <span className="rsvp-confirmed-pill">✓ {guestCount || 1} {Number(guestCount) === 1 ? 'Guest' : 'Guests'} Confirmed</span>

                <dl className="rsvp-summary">
                  {foodPreference && (
                    <div>
                      <dt>Food Preference</dt>
                      <dd>{foodPreference}</dd>
                    </div>
                  )}
                  {arrivalTime && (
                    <div>
                      <dt>Arrival</dt>
                      <dd>{arrivalTime}</dd>
                    </div>
                  )}
                  {wishes.trim() && (
                    <div>
                      <dt>Your Wishes</dt>
                      <dd>“{wishes.trim()}”</dd>
                    </div>
                  )}
                </dl>

                <div className="rsvp-form-actions">
                  <button
                    type="button"
                    className="rsvp-pill-btn rsvp-pill-btn--gold"
                    onClick={() => {
                      shouldOpenFormFromEnvelopeRef.current = false;
                      setDeliveredByDove(false);
                      setViewMode('accepted');
                    }}
                  >
                    <span>Edit Details</span>
                  </button>
                  <button type="button" className="rsvp-pill-btn rsvp-pill-btn--cream" onClick={handleResetToInvite}>
                    <span>Back to Invitation</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

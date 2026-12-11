import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

// Continuous solid-line heart + exit path normalized from the uploaded heart-airplane asset
// into a centered 420 x 340 landscape viewBox fitting inside the Mughal arch frame.
const HEART_STROKE_PATH = [
  'M 244 228',
  'C 298 192, 326 146, 322 96',
  'C 318 46, 258 34, 196 102',
  'C 156 36, 76 34, 72 98',
  'C 68 164, 138 206, 198 242',
].join(' ');

const FULL_FLIGHT_PATH = `${HEART_STROKE_PATH} C 228 262, 258 286, 282 314`;

export default function VenueDirectionsFlight({ active, reverse = false, onComplete }) {
  const flightPathRef = useRef(null);
  const strokePathRef = useRef(null);
  const planeRef = useRef(null);

  useEffect(() => {
    const flightPath = flightPathRef.current;
    const strokePath = strokePathRef.current;
    const plane = planeRef.current;
    if (!active || !flightPath || !strokePath || !plane) return;

    const totalLen = flightPath.getTotalLength();
    const strokeLen = strokePath.getTotalLength();
    const state = { t: 0 };

    function renderFrame(t) {
      const progress = reverse ? 1 - t : t;
      const dist = progress * totalLen;
      const pt = flightPath.getPointAtLength(dist);
      const step = reverse ? -2 : 2;
      const aheadDist = Math.max(0, Math.min(totalLen, dist + step));
      const behindDist = Math.max(0, Math.min(totalLen, dist - step));
      const ahead = flightPath.getPointAtLength(aheadDist);
      const behind = flightPath.getPointAtLength(behindDist);
      const angle = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * (180 / Math.PI);

      // Reveal the solid heart line along the drawn portion while keeping the final exit gap clean
      const heartFraction = Math.min(1, dist / strokeLen);
      strokePath.style.strokeDashoffset = String(1 - heartFraction);

      const fadeIn = Math.min(1, t / 0.1);
      const fadeOut = t > 0.88 ? Math.max(0, (1 - t) / 0.12) : 1;
      const scale = 0.78 + 0.22 * fadeIn;
      plane.setAttribute(
        'transform',
        `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)}) rotate(${angle.toFixed(2)}) scale(${scale.toFixed(3)})`,
      );
      plane.style.opacity = String(Math.min(fadeIn, fadeOut));
    }

    strokePath.style.strokeDashoffset = reverse ? '0' : '1';
    renderFrame(0);

    const tl = gsap.timeline({
      onComplete: () => onComplete?.(),
    });

    tl.to(state, {
      t: 1,
      duration: 1.25,
      ease: 'power1.inOut',
      onUpdate: () => renderFrame(state.t),
    });

    return () => tl.kill();
  }, [active, reverse, onComplete]);

  return (
    <div className={`venue-directions-flight${active ? ' is-active' : ''}`} aria-hidden="true">
      <svg className="venue-directions-svg" viewBox="0 0 400 330" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="venue-dir-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff3c4" />
            <stop offset="52%" stopColor="#e5b862" />
            <stop offset="100%" stopColor="#b58030" />
          </linearGradient>
          <filter id="venue-dir-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#f5c96e" floodOpacity="0.6" />
          </filter>
        </defs>

        {/* Invisible full trajectory used for airplane position & tangent orientation */}
        <path ref={flightPathRef} d={FULL_FLIGHT_PATH} fill="none" stroke="none" />

        {/* Visible solid golden heart line */}
        <path
          ref={strokePathRef}
          d={HEART_STROKE_PATH}
          fill="none"
          stroke="url(#venue-dir-gold)"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
          filter="url(#venue-dir-glow)"
        />

        {/* Sleek 2-wing jet silhouette pointing along +X */}
        <g ref={planeRef} filter="url(#venue-dir-glow)" style={{ opacity: 0 }}>
          <path
            d="M 22 0
               C 18 -2.3, 11 -2.8, 4 -2.8
               L -7 -21
               L -11.5 -21
               L -4 -2.8
               L -14 -2.2
               L -19.5 -9
               L -22.5 -9
               L -19.2 0
               L -22.5 9
               L -19.5 9
               L -14 2.2
               L -4 2.8
               L -11.5 21
               L -7 21
               L 4 2.8
               C 11 2.8, 18 2.3, 22 0 Z"
            fill="url(#venue-dir-gold)"
          />
        </g>
      </svg>
    </div>
  );
}

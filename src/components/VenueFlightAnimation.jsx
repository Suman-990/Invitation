import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

// Continuous cubic Bezier route traced from the uploaded airplane heart illustration (626 x 403):
// starts at the bottom-left location pin ring, loops through the tilted heart, and exits top-right.
// Split at the left lobe (165, 165) into two non-self-intersecting mask paths so the crossing at (338, 270)
// never reveals prematurely before the airplane completes the heart loop.
const ROUTE_PART_1 = [
  'M 74 308',
  'C 185 356, 295 322, 338 270',
  'C 412 186, 412 82, 342 74',
  'C 300 69, 282 102, 272 126',
  'C 235 92, 170 102, 165 165',
].join(' ');

const ROUTE_PART_2 = [
  'M 165 165',
  'C 160 232, 260 264, 338 270',
  'C 435 276, 508 240, 542 178',
].join(' ');

const ROUTE_PATH = `${ROUTE_PART_1} ${ROUTE_PART_2.replace(/^M [^C]+ /, '')}`;

export default function VenueFlightAnimation({ active, onComplete }) {
  const svgRef = useRef(null);
  const pinRef = useRef(null);
  const routeRef = useRef(null);
  const part1Ref = useRef(null);
  const part2Ref = useRef(null);
  const mask1Ref = useRef(null);
  const mask2Ref = useRef(null);
  const planeRef = useRef(null);

  useEffect(() => {
    const route = routeRef.current;
    const part1 = part1Ref.current;
    const part2 = part2Ref.current;
    const mask1 = mask1Ref.current;
    const mask2 = mask2Ref.current;
    const plane = planeRef.current;
    const pin = pinRef.current;
    if (!active || !route || !part1 || !part2 || !mask1 || !mask2 || !plane || !pin) return;

    const len1 = part1.getTotalLength();
    const len2 = part2.getTotalLength();
    const totalLength = len1 + len2;
    const progress = { t: 0 };

    function updatePlane(t) {
      const dist = t * totalLength;
      const inPart1 = dist <= len1;
      const activePath = inPart1 ? part1 : part2;
      const localDist = inPart1 ? dist : dist - len1;
      const activeLen = inPart1 ? len1 : len2;

      const pt = activePath.getPointAtLength(localDist);
      const ahead = activePath.getPointAtLength(Math.min(activeLen, localDist + 2));
      const behind = activePath.getPointAtLength(Math.max(0, localDist - 2));
      const angle = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * (180 / Math.PI);

      const p1 = Math.min(1, dist / len1);
      const p2 = Math.max(0, Math.min(1, (dist - len1) / len2));
      mask1.style.strokeDashoffset = String(1 - p1);
      mask2.style.strokeDashoffset = String(1 - p2);

      const fadeIn = Math.min(1, t / 0.06);
      const fadeOut = t > 0.92 ? Math.max(0, (1 - t) / 0.08) : 1;
      const scale = 0.72 + 0.28 * fadeIn;
      plane.setAttribute('transform', `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)}) rotate(${angle.toFixed(2)}) scale(${scale.toFixed(3)})`);
      plane.style.opacity = String(Math.min(fadeIn, fadeOut));
    }

    gsap.set(pin, { scale: 0.4, opacity: 0, transformOrigin: '50% 80%' });
    mask1.style.strokeDashoffset = '1';
    mask2.style.strokeDashoffset = '1';
    updatePlane(0);

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete?.();
      },
    });

    tl.to(pin, {
      scale: 1,
      opacity: 1,
      duration: 0.28,
      ease: 'back.out(1.8)',
    });

    tl.to(
      progress,
      {
        t: 1,
        duration: 1.85,
        ease: 'power1.inOut',
        onUpdate: () => updatePlane(progress.t),
      },
      0.16,
    );

    return () => {
      tl.kill();
    };
  }, [active, onComplete]);

  return (
    <div className={`venue-flight-overlay${active ? ' is-active' : ''}`} aria-hidden="true">
      <svg
        ref={svgRef}
        className="venue-flight-svg"
        viewBox="0 0 626 403"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="venue-flight-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff2bf" />
            <stop offset="50%" stopColor="#e4b760" />
            <stop offset="100%" stopColor="#b98332" />
          </linearGradient>
          <filter id="venue-flight-glow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#f5c96e" floodOpacity="0.55" />
          </filter>
          <mask id="venue-route-mask-1">
            <path
              ref={mask1Ref}
              d={ROUTE_PART_1}
              fill="none"
              stroke="#ffffff"
              strokeWidth="12"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset="1"
            />
          </mask>
          <mask id="venue-route-mask-2">
            <path
              ref={mask2Ref}
              d={ROUTE_PART_2}
              fill="none"
              stroke="#ffffff"
              strokeWidth="12"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset="1"
            />
          </mask>
        </defs>

        <g ref={pinRef} filter="url(#venue-flight-glow)">
          <ellipse cx="60" cy="309" rx="14" ry="5" stroke="url(#venue-flight-gold)" strokeWidth="2.6" />
          <path
            d="M60 306 C49 293 42 283 42 273 A18 18 0 1 1 78 273 C78 283 71 293 60 306 Z"
            fill="url(#venue-flight-gold)"
          />
          <circle cx="60" cy="273" r="7.2" fill="#111d24" />
        </g>

        <g ref={routeRef} filter="url(#venue-flight-glow)">
          <path
            ref={part1Ref}
            d={ROUTE_PART_1}
            fill="none"
            stroke="url(#venue-flight-gold)"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeDasharray="8 8"
            mask="url(#venue-route-mask-1)"
          />
          <path
            ref={part2Ref}
            d={ROUTE_PART_2}
            fill="none"
            stroke="url(#venue-flight-gold)"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeDasharray="8 8"
            mask="url(#venue-route-mask-2)"
          />
        </g>

        {/* Airplane pointing along +X so tangent angle rotation aligns nose-forward */}
        <g ref={planeRef} filter="url(#venue-flight-glow)" style={{ opacity: 0 }}>
          <path
            d="M 24 0
               C 20 -2.6, 13 -3.2, 6 -3.2
               L -5 -20
               L -10 -20
               L -3 -3.2
               L -14 -2.6
               L -19 -9.5
               L -22.5 -9.5
               L -19.5 0
               L -22.5 9.5
               L -19 9.5
               L -14 2.6
               L -3 3.2
               L -10 20
               L -5 20
               L 6 3.2
               C 13 3.2, 20 2.6, 24 0 Z"
            fill="url(#venue-flight-gold)"
          />
          <rect x="-1" y="-11.5" width="4.2" height="2.4" rx="1.1" fill="url(#venue-flight-gold)" />
          <rect x="-1" y="9.1" width="4.2" height="2.4" rx="1.1" fill="url(#venue-flight-gold)" />
          <rect x="-3" y="-16" width="3.6" height="2.1" rx="1" fill="url(#venue-flight-gold)" />
          <rect x="-3" y="13.9" width="3.6" height="2.1" rx="1" fill="url(#venue-flight-gold)" />
        </g>
      </svg>
    </div>
  );
}

import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const VIEWBOX_X = 0;
const VIEWBOX_Y = 55;
const VIEWBOX_W = 760;
const VIEWBOX_H = 455;
const HEART_CENTER_X = 380;
const HEART_CENTER_Y = 282;

// Right arc starts at top cleft (380, 168), sweeps around right lobe, and finishes at bottom tip (380, 464).
const RIGHT_HEART_SEGS = [
  [
    [380, 168],
    [434, 114],
    [560, 82],
    [608, 204],
  ],
  [
    [608, 204],
    [644, 296],
    [526, 390],
    [380, 464],
  ],
];

// Left arc mirrors the right arc from top cleft down around left lobe to bottom tip.
const LEFT_HEART_SEGS = [
  [
    [380, 168],
    [326, 114],
    [200, 82],
    [152, 204],
  ],
  [
    [152, 204],
    [116, 296],
    [234, 390],
    [380, 464],
  ],
];

// Soft delicate tendril curls crossing at the base of the heart
const RIGHT_TIP_CURL_SEG = [
  [380, 464],
  [368, 471],
  [360, 474],
  [354, 471],
];

const LEFT_TIP_CURL_SEG = [
  [380, 464],
  [392, 471],
  [400, 474],
  [406, 471],
];

function evalCubic(p0, p1, p2, p3, t) {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  const x = mt2 * mt * p0[0] + 3 * mt2 * t * p1[0] + 3 * mt * t2 * p2[0] + t2 * t * p3[0];
  const y = mt2 * mt * p0[1] + 3 * mt2 * t * p1[1] + 3 * mt * t2 * p2[1] + t2 * t * p3[1];
  const dx = 3 * mt2 * (p1[0] - p0[0]) + 6 * mt * t * (p2[0] - p1[0]) + 3 * t2 * (p3[0] - p2[0]);
  const dy = 3 * mt2 * (p1[1] - p0[1]) + 6 * mt * t * (p2[1] - p1[1]) + 3 * t2 * (p3[1] - p2[1]);
  return { x, y, dx, dy };
}

function buildLookup(segments, samplesPerSeg = 64) {
  const pts = [];
  let totalLen = 0;

  segments.forEach((seg) => {
    const [p0, p1, p2, p3] = seg;
    for (let i = 0; i <= samplesPerSeg; i++) {
      if (pts.length > 0 && i === 0) continue;
      const t = i / samplesPerSeg;
      const { x, y, dx, dy } = evalCubic(p0, p1, p2, p3, t);
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;
      if (pts.length > 0) {
        const prev = pts[pts.length - 1];
        totalLen += Math.hypot(x - prev.x, y - prev.y);
      }
      pts.push({
        x,
        y,
        dist: totalLen,
        angle: (Math.atan2(dy, dx) * 180) / Math.PI,
        nx: -uy,
        ny: ux,
      });
    }
  });

  return { pts, totalLen };
}

function sampleSpline(lookup, u) {
  const { pts, totalLen } = lookup;
  const target = Math.max(0, Math.min(1, u)) * totalLen;
  let lo = 0;
  let hi = pts.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (pts[mid].dist <= target) lo = mid;
    else hi = mid;
  }
  const a = pts[lo];
  const b = pts[hi];
  const span = b.dist - a.dist || 1;
  const alpha = Math.max(0, Math.min(1, (target - a.dist) / span));
  return {
    x: a.x + (b.x - a.x) * alpha,
    y: a.y + (b.y - a.y) * alpha,
    angle: a.angle + (b.angle - a.angle) * alpha,
    nx: a.nx + (b.nx - a.nx) * alpha,
    ny: a.ny + (b.ny - a.ny) * alpha,
  };
}

function toBezierD(segments) {
  const [first, ...rest] = segments;
  const parts = [
    `M ${first[0][0].toFixed(1)} ${first[0][1].toFixed(1)}`,
    `C ${first[1][0].toFixed(1)} ${first[1][1].toFixed(1)}, ${first[2][0].toFixed(1)} ${first[2][1].toFixed(1)}, ${first[3][0].toFixed(1)} ${first[3][1].toFixed(1)}`,
  ];
  rest.forEach((seg) => {
    parts.push(
      `C ${seg[1][0].toFixed(1)} ${seg[1][1].toFixed(1)}, ${seg[2][0].toFixed(1)} ${seg[2][1].toFixed(1)}, ${seg[3][0].toFixed(1)} ${seg[3][1].toFixed(1)}`,
    );
  });
  return parts.join(' ');
}

function pointsToSmoothPath(points) {
  if (points.length < 2) return '';
  const cmds = [`M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    cmds.push(`C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`);
  }
  return cmds.join(' ');
}

function buildBraidedPath(lookup, amp, cycles, phase = 0, steps = 72) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const sample = sampleSpline(lookup, u);
    const envelope = Math.sin(Math.PI * u);
    const offset = amp * envelope * Math.sin(cycles * Math.PI * 2 * u + phase);
    pts.push([sample.x + sample.nx * offset, sample.y + sample.ny * offset]);
  }
  return pointsToSmoothPath(pts);
}

// Precompute static heart geometry once so rendering is deterministic and layout-free.
const RIGHT_HEART_LOOKUP = buildLookup(RIGHT_HEART_SEGS, 64);
const LEFT_HEART_LOOKUP = buildLookup(LEFT_HEART_SEGS, 64);

const RIGHT_HEART_D = `${toBezierD(RIGHT_HEART_SEGS)} ${toBezierD([RIGHT_TIP_CURL_SEG]).replace(/^M [^C]+ /, '')}`;
const LEFT_HEART_D = `${toBezierD(LEFT_HEART_SEGS)} ${toBezierD([LEFT_TIP_CURL_SEG]).replace(/^M [^C]+ /, '')}`;

const RIGHT_BRAID_A_D = buildBraidedPath(RIGHT_HEART_LOOKUP, 8, 5, 0, 72);
const RIGHT_BRAID_B_D = buildBraidedPath(RIGHT_HEART_LOOKUP, -6, 5, 0.55, 72);
const LEFT_BRAID_A_D = buildBraidedPath(LEFT_HEART_LOOKUP, -8, 5, 0, 72);
const LEFT_BRAID_B_D = buildBraidedPath(LEFT_HEART_LOOKUP, 6, 5, 0.55, 72);

// Lush pairs & sprigs of golden leaves growing along the intertwined heart contour
const HEART_LEAF_NODES = [
  { u: 0.04, side: -1, scale: 0.9, tilt: -36 },
  { u: 0.08, side: 1, scale: 1.05, tilt: 42 },
  { u: 0.12, side: -1, scale: 1.12, tilt: -44 },
  { u: 0.17, side: 1, scale: 0.94, tilt: 34 },
  { u: 0.21, side: -1, scale: 1.18, tilt: -46 },
  { u: 0.25, side: 1, scale: 0.96, tilt: 40 },
  { u: 0.29, side: -1, scale: 1.04, tilt: -38 },
  { u: 0.33, side: 1, scale: 1.2, tilt: 44 },
  { u: 0.38, side: -1, scale: 0.98, tilt: -36 },
  { u: 0.42, side: 1, scale: 1.14, tilt: 42 },
  { u: 0.47, side: -1, scale: 1.06, tilt: -45 },
  { u: 0.52, side: 1, scale: 0.92, tilt: 36 },
  { u: 0.56, side: -1, scale: 1.16, tilt: -40 },
  { u: 0.61, side: 1, scale: 1.02, tilt: 42 },
  { u: 0.66, side: -1, scale: 1.08, tilt: -44 },
  { u: 0.71, side: 1, scale: 0.95, tilt: 38 },
  { u: 0.76, side: -1, scale: 1.12, tilt: -42 },
  { u: 0.81, side: 1, scale: 0.9, tilt: 36 },
  { u: 0.86, side: -1, scale: 1.0, tilt: -40 },
  { u: 0.91, side: 1, scale: 0.86, tilt: 34 },
  { u: 0.96, side: -1, scale: 0.82, tilt: -28 },
];

const HEART_LEAVES = HEART_LEAF_NODES.flatMap((node, idx) => {
  const ptR = sampleSpline(RIGHT_HEART_LOOKUP, node.u);
  const ptL = sampleSpline(LEFT_HEART_LOOKUP, node.u);
  return [
    {
      id: `hl-r-${idx}`,
      u: node.u,
      x: ptR.x + ptR.nx * (node.side * 2.5),
      y: ptR.y + ptR.ny * (node.side * 2.5),
      angle: ptR.angle + node.tilt,
      scale: node.scale,
      variant: idx % 2,
    },
    {
      id: `hl-l-${idx}`,
      u: node.u,
      x: ptL.x - ptL.nx * (node.side * 2.5),
      y: ptL.y - ptL.ny * (node.side * 2.5),
      angle: ptL.angle - node.tilt,
      scale: node.scale,
      variant: (idx + 1) % 2,
    },
  ];
});

// Organic clusters of pink sakura blossoms and rose buds blooming progressively along the heart
const HEART_BLOOMS = (() => {
  const items = [
    { id: 'fl-crown', type: 'flower', x: 380, y: 164, scale: 1.24, rot: -6, u: 0.02 },
    { id: 'fl-crown-s', type: 'flower', x: 356, y: 152, scale: 0.78, rot: -26, u: 0.05 },
    { id: 'bd-crown-l', type: 'bud', x: 342, y: 138, scale: 0.85, rot: -50, u: 0.07 },
    { id: 'bd-crown-r', type: 'bud', x: 406, y: 147, scale: 0.88, rot: 46, u: 0.06 },
  ];

  const arcClusters = [
    { u: 0.16, type: 'flower', scale: 1.15, offset: -5, rotOffset: 10 },
    { u: 0.2, type: 'flower', scale: 0.76, offset: 8, rotOffset: -24 },
    { u: 0.23, type: 'bud', scale: 0.84, offset: -9, rotOffset: 34 },
    { u: 0.35, type: 'flower', scale: 1.24, offset: 4, rotOffset: -16 },
    { u: 0.39, type: 'bud', scale: 0.88, offset: -10, rotOffset: 28 },
    { u: 0.54, type: 'flower', scale: 1.1, offset: -4, rotOffset: 20 },
    { u: 0.58, type: 'flower', scale: 0.74, offset: 9, rotOffset: -18 },
    { u: 0.72, type: 'flower', scale: 1.02, offset: 4, rotOffset: -12 },
    { u: 0.77, type: 'bud', scale: 0.82, offset: -8, rotOffset: 36 },
    { u: 0.89, type: 'flower', scale: 0.84, offset: 4, rotOffset: 18 },
  ];

  arcClusters.forEach((spec, idx) => {
    const ptR = sampleSpline(RIGHT_HEART_LOOKUP, spec.u);
    const ptL = sampleSpline(LEFT_HEART_LOOKUP, spec.u);
    items.push({
      id: `fl-r-${idx}`,
      type: spec.type,
      x: ptR.x + ptR.nx * spec.offset,
      y: ptR.y + ptR.ny * spec.offset,
      scale: spec.scale,
      rot: ptR.angle + spec.rotOffset,
      u: spec.u,
    });
    items.push({
      id: `fl-l-${idx}`,
      type: spec.type,
      x: ptL.x - ptL.nx * spec.offset,
      y: ptL.y - ptL.ny * spec.offset,
      scale: spec.scale,
      rot: ptL.angle - spec.rotOffset,
      u: spec.u,
    });
  });

  items.push(
    { id: 'fl-tip', type: 'flower', x: 380, y: 463, scale: 1.16, rot: 12, u: 0.98 },
    { id: 'bd-tip-l', type: 'bud', x: 361, y: 468, scale: 0.82, rot: -115, u: 1.0 },
    { id: 'bd-tip-r', type: 'bud', x: 399, y: 468, scale: 0.82, rot: 115, u: 1.0 },
  );

  return items;
})();

// Crisp tiny golden sparkles radiating outward from the heart contour
const HEART_SPARKLES = Array.from({ length: 40 }, (_, idx) => {
  const isRight = idx % 2 === 0;
  const arcIdx = Math.floor(idx / 2);
  const u = (arcIdx + 0.35) / 20;
  const pt = sampleSpline(isRight ? RIGHT_HEART_LOOKUP : LEFT_HEART_LOOKUP, u);
  const jitterX = Math.sin(idx * 4.7) * 12;
  const jitterY = Math.cos(idx * 3.3) * 12;
  const sx = pt.x + jitterX;
  const sy = pt.y + jitterY;
  const vx = sx - HEART_CENTER_X;
  const vy = sy - HEART_CENTER_Y;
  const mag = Math.hypot(vx, vy) || 1;
  const dist = 28 + ((idx * 17) % 54);

  return {
    id: `sp-${idx}`,
    x: sx,
    y: sy,
    dx: (vx / mag) * dist,
    dy: (vy / mag) * dist,
    size: 3.0 + (idx % 4) * 1.35,
    isStar: idx % 5 !== 2,
    delayOffset: (idx % 10) * 0.08,
    u,
  };
});

function GoldenLeaf({ leaf, className }) {
  const fillId = leaf.variant === 0 ? 'url(#rsvp-heart-leaf-gold-a)' : 'url(#rsvp-heart-leaf-gold-b)';
  return (
    <g transform={`translate(${leaf.x.toFixed(1)}, ${leaf.y.toFixed(1)}) rotate(${leaf.angle.toFixed(1)})`}>
      <g className={className} data-u={leaf.u}>
        <g transform={`scale(${leaf.scale.toFixed(2)})`}>
          <path
            d="M 0 0 C 5.5 -6.8, 15.5 -8.8, 24.5 -1.4 C 16.2 6.4, 6.2 6.8, 0 0 Z"
            fill={fillId}
            stroke="#fff0ba"
            strokeOpacity="0.5"
            strokeWidth="0.6"
          />
          <path
            d="M 1.2 0 Q 11.5 -1.3 22 -1.2"
            fill="none"
            stroke="#fff8dc"
            strokeOpacity="0.76"
            strokeWidth="0.75"
            strokeLinecap="round"
          />
        </g>
      </g>
    </g>
  );
}

function SakuraBlossom({ bloom }) {
  const petalAngles = [0, 72, 144, 216, 288];
  const stamenAngles = [18, 63, 108, 153, 198, 243, 288, 333];

  return (
    <g
      className="rsvp-celebration-bloom-anchor"
      transform={`translate(${bloom.x.toFixed(1)}, ${bloom.y.toFixed(1)}) rotate(${bloom.rot.toFixed(1)})`}
    >
      <g className="rsvp-celebration-flower" data-u={bloom.u}>
        <g transform={`scale(${bloom.scale.toFixed(2)})`}>
          <g className="rsvp-celebration-flower-petals">
            {petalAngles.map((deg) => (
              <g key={deg} transform={`rotate(${deg})`}>
                <path
                  d="M 0 0 C -5.4 -5.8, -9 -14.4, -3.7 -19 C -1.5 -20.6, -0.5 -18.3, 0 -16.7 C 0.5 -18.3, 1.5 -20.6, 3.7 -19 C 9 -14.4, 5.4 -5.8, 0 0 Z"
                  fill="url(#rsvp-heart-petal-pink)"
                  stroke="#ffe9ee"
                  strokeOpacity="0.65"
                  strokeWidth="0.55"
                />
                <path
                  d="M 0 -2.5 L 0 -13.2"
                  stroke="#d96b88"
                  strokeOpacity="0.45"
                  strokeWidth="0.7"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </g>
          <g className="rsvp-celebration-flower-center">
            {stamenAngles.map((deg) => (
              <g key={deg} transform={`rotate(${deg})`}>
                <line x1="0" y1="0" x2="0" y2="-5.4" stroke="#f7d57b" strokeWidth="0.65" />
                <circle cx="0" cy="-5.8" r="0.95" fill="#fff3bd" />
              </g>
            ))}
            <circle cx="0" cy="0" r="3.1" fill="url(#rsvp-heart-stamen-gold)" />
          </g>
        </g>
      </g>
    </g>
  );
}

function BlossomBud({ bloom }) {
  return (
    <g
      className="rsvp-celebration-bloom-anchor"
      transform={`translate(${bloom.x.toFixed(1)}, ${bloom.y.toFixed(1)}) rotate(${bloom.rot.toFixed(1)})`}
    >
      <g className="rsvp-celebration-bud" data-u={bloom.u}>
        <g transform={`scale(${bloom.scale.toFixed(2)})`}>
          <path
            d="M 0 3 C -4 -2, -5.5 -10, 0 -14 C 5.5 -10, 4 -2, 0 3 Z"
            fill="url(#rsvp-heart-petal-pink)"
            stroke="#ffe6ec"
            strokeOpacity="0.6"
            strokeWidth="0.5"
          />
          <path
            d="M -2.5 3.5 C -1.5 0, 0 0, 0 4.5 C 0 0, 1.5 0, 2.5 3.5 Z"
            fill="url(#rsvp-heart-leaf-gold-b)"
          />
        </g>
      </g>
    </g>
  );
}

export default function RsvpAcceptCelebration({ onComplete }) {
  const rootRef = useRef(null);
  const haloRef = useRef(null);
  const crownFlashRef = useRef(null);
  const tipFlashRef = useRef(null);
  const rightHeartRef = useRef(null);
  const leftHeartRef = useRef(null);
  const rightBraidARef = useRef(null);
  const rightBraidBRef = useRef(null);
  const leftBraidARef = useRef(null);
  const leftBraidBRef = useRef(null);
  const messageWrapRef = useRef(null);
  const ornamentRef = useRef(null);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  function finishCelebration() {
    if (completedRef.current) return;
    completedRef.current = true;
    onCompleteRef.current?.();
  }

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      finishCelebration();
      return undefined;
    }

    const ctx = gsap.context(() => {
      const heartPaths = [
        rightHeartRef.current,
        leftHeartRef.current,
        rightBraidARef.current,
        rightBraidBRef.current,
        leftBraidARef.current,
        leftBraidBRef.current,
      ].filter(Boolean);

      const heartLeaves = gsap.utils.toArray('.rsvp-celebration-heart-leaf', root);
      const flowers = gsap.utils.toArray('.rsvp-celebration-flower', root);
      const buds = gsap.utils.toArray('.rsvp-celebration-bud', root);
      const sparkles = gsap.utils.toArray('.rsvp-celebration-sparkle', root);

      gsap.set(root, { opacity: 1 });
      gsap.set(haloRef.current, { opacity: 0, scale: 0.55, transformOrigin: '50% 50%' });
      gsap.set([crownFlashRef.current, tipFlashRef.current], { opacity: 0, scale: 0.3, transformOrigin: '50% 50%' });
      gsap.set(heartPaths, { strokeDashoffset: 1 });
      gsap.set(heartLeaves, { scale: 0, opacity: 0, transformOrigin: '0% 50%' });
      gsap.set(flowers, { scale: 0, opacity: 0, transformOrigin: '50% 50%' });
      gsap.set('.rsvp-celebration-flower-petals', { scale: 0.4, rotation: -22, transformOrigin: '50% 50%' });
      gsap.set('.rsvp-celebration-flower-center', { scale: 0.28, opacity: 0, transformOrigin: '50% 50%' });
      gsap.set(buds, { scale: 0, opacity: 0, transformOrigin: '50% 85%' });
      gsap.set(sparkles, { x: 0, y: 0, scale: 0, opacity: 0, transformOrigin: '50% 50%' });
      gsap.set(messageWrapRef.current, { opacity: 0, y: 12, scale: 0.92, filter: 'blur(6px)' });
      gsap.set(ornamentRef.current, { scaleX: 0.2, opacity: 0, transformOrigin: '50% 50%' });

      const tl = gsap.timeline({
        onComplete: () => finishCelebration(),
      });

      // Act 1: Immediate golden spark & ambient halo at the crown above the closed envelope
      tl.to(haloRef.current, { opacity: 0.72, scale: 0.92, duration: 1.0, ease: 'power2.out' }, 0);
      tl.to(crownFlashRef.current, { opacity: 0.95, scale: 1.2, duration: 0.22, ease: 'power2.out' }, 0);
      tl.to(crownFlashRef.current, { opacity: 0, scale: 1.75, duration: 0.44, ease: 'power2.out' }, 0.22);

      // Act 2: Two intertwined golden vine streams sweep immediately from the crown around both lobes to meet at the base
      tl.to([rightHeartRef.current, leftHeartRef.current], {
        strokeDashoffset: 0,
        duration: 1.05,
        ease: 'power2.inOut',
      }, 0.04);

      tl.to([rightBraidARef.current, leftBraidARef.current, rightBraidBRef.current, leftBraidBRef.current], {
        strokeDashoffset: 0,
        duration: 1.1,
        stagger: 0.04,
        ease: 'power2.inOut',
      }, 0.06);

      heartLeaves.forEach((leafEl) => {
        const u = parseFloat(leafEl.dataset.u || '0.5');
        const at = 0.08 + u * 0.94;
        tl.to(leafEl, { scale: 1, opacity: 1, duration: 0.36, ease: 'back.out(1.7)' }, at);
      });

      tl.to(tipFlashRef.current, { opacity: 0.9, scale: 1.15, duration: 0.24, ease: 'power2.out' }, 1.02);
      tl.to(tipFlashRef.current, { opacity: 0, scale: 1.7, duration: 0.46, ease: 'power2.out' }, 1.26);

      // Act 3: Pink flowers bloom progressively along the heart
      flowers.forEach((flowerEl) => {
        const u = parseFloat(flowerEl.dataset.u || '0.5');
        const at = 0.42 + u * 0.92;
        const petals = flowerEl.querySelector('.rsvp-celebration-flower-petals');
        const center = flowerEl.querySelector('.rsvp-celebration-flower-center');

        tl.to(flowerEl, { scale: 1, opacity: 1, duration: 0.42, ease: 'back.out(1.7)' }, at);
        if (petals) {
          tl.to(petals, { scale: 1, rotation: 0, duration: 0.48, ease: 'back.out(1.5)' }, at);
        }
        if (center) {
          tl.to(center, { scale: 1, opacity: 1, duration: 0.28, ease: 'power2.out' }, at + 0.14);
        }
      });

      buds.forEach((budEl) => {
        const u = parseFloat(budEl.dataset.u || '0.5');
        const at = 0.48 + u * 0.88;
        tl.to(budEl, { scale: 1, opacity: 1, duration: 0.34, ease: 'back.out(1.8)' }, at);
      });

      // Act 4: Tiny golden sparkles radiate outward & center reveals the message
      tl.to(haloRef.current, { opacity: 1, scale: 1.06, duration: 0.7, ease: 'power2.out' }, 1.05);

      tl.to(
        messageWrapRef.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.7,
          ease: 'power3.out',
        },
        1.12,
      );

      tl.to(
        ornamentRef.current,
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.56,
          ease: 'power2.out',
        },
        1.24,
      );

      sparkles.forEach((sparkEl) => {
        const dx = parseFloat(sparkEl.dataset.dx || '0');
        const dy = parseFloat(sparkEl.dataset.dy || '0');
        const u = parseFloat(sparkEl.dataset.u || '0.5');
        const delay = parseFloat(sparkEl.dataset.delay || '0');
        const startAt = 0.92 + u * 0.72 + delay * 1.2;

        tl.to(
          sparkEl,
          {
            opacity: 0.98,
            scale: 1.15,
            duration: 0.28,
            ease: 'power2.out',
          },
          startAt,
        );
        tl.to(
          sparkEl,
          {
            x: dx,
            y: dy,
            rotation: 65,
            duration: 1.35,
            ease: 'power2.out',
          },
          startAt,
        );
        tl.to(
          sparkEl,
          {
            opacity: 0,
            scale: 0.25,
            duration: 0.45,
            ease: 'power1.in',
          },
          startAt + 0.88,
        );
      });

      // Act 5: Radiant hold then dissolve cleanly so the envelope opens for the form
      tl.to(
        root,
        {
          opacity: 0,
          scale: 1.03,
          duration: 0.46,
          ease: 'power2.inOut',
        },
        2.98,
      );
    }, root);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="rsvp-celebration-stage" role="status" aria-live="polite">
      <div className="rsvp-celebration-heart-wrap">
        <div ref={haloRef} className="rsvp-celebration-halo" aria-hidden="true" />

        <svg
          className="rsvp-celebration-svg"
          viewBox={`${VIEWBOX_X} ${VIEWBOX_Y} ${VIEWBOX_W} ${VIEWBOX_H}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="rsvp-heart-vine-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff3c4" />
              <stop offset="50%" stopColor="#e6b85c" />
              <stop offset="100%" stopColor="#b98332" />
            </linearGradient>
            <linearGradient id="rsvp-heart-vine-soft" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fbe9ad" />
              <stop offset="55%" stopColor="#d8a346" />
              <stop offset="100%" stopColor="#9f6e24" />
            </linearGradient>
            <linearGradient id="rsvp-heart-leaf-gold-a" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff4c8" />
              <stop offset="55%" stopColor="#e5b95d" />
              <stop offset="100%" stopColor="#a77426" />
            </linearGradient>
            <linearGradient id="rsvp-heart-leaf-gold-b" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#b88432" />
              <stop offset="50%" stopColor="#f2ce7b" />
              <stop offset="100%" stopColor="#fff5cf" />
            </linearGradient>
            <radialGradient id="rsvp-heart-petal-pink" cx="45%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#fff5f7" />
              <stop offset="52%" stopColor="#f8bccb" />
              <stop offset="100%" stopColor="#e7869f" />
            </radialGradient>
            <radialGradient id="rsvp-heart-stamen-gold" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fff2b0" />
              <stop offset="65%" stopColor="#e3a634" />
              <stop offset="100%" stopColor="#a96a16" />
            </radialGradient>
            <radialGradient id="rsvp-heart-spark-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffbe2" stopOpacity="1" />
              <stop offset="40%" stopColor="#f5c96e" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#e4b760" stopOpacity="0" />
            </radialGradient>
            <filter id="rsvp-heart-glow" x="-18%" y="-25%" width="136%" height="150%">
              <feDropShadow dx="0" dy="0" stdDeviation="3.2" floodColor="#f5c96e" floodOpacity="0.5" />
            </filter>
            <filter id="rsvp-heart-bloom-shadow" x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow dx="0" dy="2" stdDeviation="2.4" floodColor="#070e13" floodOpacity="0.45" />
            </filter>
          </defs>

          {/* Intertwined primary and braided heart vines */}
          <g filter="url(#rsvp-heart-glow)">
            <path
              ref={rightBraidARef}
              d={RIGHT_BRAID_A_D}
              stroke="url(#rsvp-heart-vine-soft)"
              strokeWidth="1.9"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
            />
            <path
              ref={leftBraidARef}
              d={LEFT_BRAID_A_D}
              stroke="url(#rsvp-heart-vine-soft)"
              strokeWidth="1.9"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
            />
            <path
              ref={rightHeartRef}
              d={RIGHT_HEART_D}
              stroke="url(#rsvp-heart-vine-gold)"
              strokeWidth="3.4"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
            />
            <path
              ref={leftHeartRef}
              d={LEFT_HEART_D}
              stroke="url(#rsvp-heart-vine-gold)"
              strokeWidth="3.4"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
            />
            <path
              ref={rightBraidBRef}
              d={RIGHT_BRAID_B_D}
              stroke="url(#rsvp-heart-vine-gold)"
              strokeWidth="1.45"
              strokeOpacity="0.88"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
            />
            <path
              ref={leftBraidBRef}
              d={LEFT_BRAID_B_D}
              stroke="url(#rsvp-heart-vine-gold)"
              strokeWidth="1.45"
              strokeOpacity="0.88"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
            />
          </g>

          {/* Crown & tip intersection light blooms */}
          <circle ref={crownFlashRef} cx="380" cy="168" r="22" fill="url(#rsvp-heart-spark-glow)" />
          <circle ref={tipFlashRef} cx="380" cy="464" r="20" fill="url(#rsvp-heart-spark-glow)" />

          {/* Sculpted golden leaves unfurling along the heart */}
          <g>
            {HEART_LEAVES.map((leaf) => (
              <GoldenLeaf key={leaf.id} leaf={leaf} className="rsvp-celebration-heart-leaf" />
            ))}
          </g>

          {/* Pink blossoms & buds blooming progressively along the heart */}
          <g filter="url(#rsvp-heart-bloom-shadow)">
            {HEART_BLOOMS.map((bloom) =>
              bloom.type === 'flower' ? (
                <SakuraBlossom key={bloom.id} bloom={bloom} />
              ) : (
                <BlossomBud key={bloom.id} bloom={bloom} />
              ),
            )}
          </g>

          {/* Tiny golden sparkles radiating outward */}
          <g>
            {HEART_SPARKLES.map((sp) => (
              <g key={sp.id} transform={`translate(${sp.x.toFixed(1)}, ${sp.y.toFixed(1)})`}>
                <g
                  className="rsvp-celebration-sparkle"
                  data-dx={sp.dx.toFixed(1)}
                  data-dy={sp.dy.toFixed(1)}
                  data-u={sp.u.toFixed(2)}
                  data-delay={sp.delayOffset.toFixed(2)}
                >
                  {sp.isStar ? (
                    <>
                      <circle cx="0" cy="0" r={sp.size * 0.95} fill="url(#rsvp-heart-spark-glow)" opacity="0.55" />
                      <path
                        d={`M 0 ${-sp.size} Q 0 0 ${sp.size} 0 Q 0 0 0 ${sp.size} Q 0 0 ${-sp.size} 0 Q 0 0 0 ${-sp.size} Z`}
                        fill="#fff7d1"
                      />
                    </>
                  ) : (
                    <circle cx="0" cy="0" r={sp.size * 0.45} fill="url(#rsvp-heart-spark-glow)" />
                  )}
                </g>
              </g>
            ))}
          </g>
        </svg>

        <div className="rsvp-celebration-message-anchor">
          <div ref={messageWrapRef} className="rsvp-celebration-message">
            <p className="rsvp-celebration-text">
              We’re delighted
              <br />
              you’ll be there!
            </p>
            <span ref={ornamentRef} className="rsvp-celebration-ornament" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

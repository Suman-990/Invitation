import React, { useState, useEffect, useRef } from 'react';
import './CeremonyCards.css';

// SVG Icons accurately matching the illustrations from the screenshot
function HaldiIcon() {
  return (
    <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Radiant aura dots */}
      <circle cx="50" cy="40" r="32" stroke="#F3CE7F" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
      <circle cx="28" cy="28" r="1.5" fill="#E5A93C" />
      <circle cx="72" cy="28" r="1.5" fill="#E5A93C" />
      {/* Floating flower */}
      <g transform="translate(46, 18)">
        <circle cx="4" cy="4" r="2.5" fill="#E5A93C" />
        <path d="M4 0 L4.8 2.5 L7.5 1.5 L5.8 3.8 L7.8 5.5 L5.2 6 L5.8 8.5 L3.8 6.8 L2 8.5 L2.6 6 L0 5.5 L2.2 3.8 L0.5 1.5 L3.2 2.5 Z" fill="#F8B838" />
      </g>
      {/* Golden Urli / Turmeric Bowl */}
      <ellipse cx="50" cy="52" rx="28" ry="14" fill="#C88421" />
      <ellipse cx="50" cy="48" rx="27" ry="12" fill="#EBA83A" />
      <ellipse cx="50" cy="46" rx="25" ry="10" fill="#FAD15C" />
      <ellipse cx="50" cy="45" rx="23" ry="8" fill="#FEE585" />
      {/* Turmeric Paste Highlights */}
      <ellipse cx="46" cy="44" rx="16" ry="5" fill="#FFF2B2" opacity="0.75" />
    </svg>
  );
}

function MehendiIcon() {
  return (
    <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Subtle dotted aura */}
      <circle cx="50" cy="40" r="30" stroke="#8ED0B5" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
      {/* Henna Mandala Star */}
      <g transform="translate(60, 42)">
        <circle cx="8" cy="8" r="8" stroke="#247B59" strokeWidth="1.2" strokeDasharray="2 2" fill="none" />
        <circle cx="8" cy="8" r="2.5" fill="#247B59" />
        <path d="M8 3 L9 6 L12 5 L10 8 L13 9 L10 11 L12 13 L9 12 L8 15 L7 12 L4 13 L6 11 L3 9 L6 8 L4 5 L7 6 Z" fill="#247B59" opacity="0.7" />
      </g>
      {/* Henna Cone */}
      <g transform="translate(18, 10)">
        {/* Main Cone Body */}
        <path d="M42 48 L22 12 L38 4 L42 48 Z" fill="#1B6F4F" />
        {/* Decorative Top band */}
        <polygon points="22,12 38,4 35,0 20,8" fill="#0D4B34" />
        <path d="M30 20 L27 22 L35 25" stroke="#FFFFFF" strokeWidth="1.2" fill="none" opacity="0.6" />
        {/* Golden Tip */}
        <polygon points="41,44 43,48 40,48" fill="#D9A84E" />
      </g>
    </svg>
  );
}

function SangeetIcon() {
  return (
    <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Aura and sparkles */}
      <ellipse cx="50" cy="46" rx="30" ry="16" fill="#F4E9FF" opacity="0.8" />
      {/* Festoon Bunting Flags */}
      <path d="M22 24 Q50 30 78 24" stroke="#632B8C" strokeWidth="1" strokeDasharray="2 2" fill="none" opacity="0.6" />
      <polygon points="28,25 34,26 31,32" fill="#E5A93C" />
      <polygon points="38,27 44,28 41,34" fill="#B32242" />
      <polygon points="48,28 54,28 51,35" fill="#247B59" />
      <polygon points="58,28 64,27 61,34" fill="#3A86FF" />
      <polygon points="68,26 74,25 71,32" fill="#E5A93C" />
      {/* Dholak Drum */}
      <g transform="translate(18, 30)">
        {/* Drum Barrel (Purple) */}
        <path d="M12 18 C12 10, 48 10, 48 18 L50 26 C50 34, 10 34, 10 26 Z" fill="#582182" />
        <path d="M11 20 C11 12, 47 12, 47 20 L48 25 C48 33, 10 33, 10 25 Z" fill="#6B2CA0" />
        {/* Golden Cords / Zig-Zag Lacing */}
        <path d="M12 14 L20 30 L28 14 L36 30 L44 14" stroke="#F3CE7F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Left Drum Head */}
        <ellipse cx="10" cy="22" rx="4" ry="9" fill="#E5A93C" />
        <ellipse cx="10" cy="22" rx="2.5" ry="6" fill="#784711" />
        {/* Right Drum Head */}
        <ellipse cx="48" cy="22" rx="4" ry="9" fill="#E5A93C" />
        <ellipse cx="48" cy="22" rx="2.5" ry="6" fill="#784711" />
      </g>
    </svg>
  );
}

function WeddingIcon() {
  return (
    <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Sacred Halo Glow */}
      <circle cx="50" cy="46" r="26" fill="#FFF0F2" />
      {/* Mandap Canopy Pillars */}
      <rect x="30" y="24" width="3" height="34" fill="#B32242" rx="1.5" />
      <rect x="67" y="24" width="3" height="34" fill="#B32242" rx="1.5" />
      {/* Curved Roof Arch */}
      <path d="M26 25 Q50 16 74 25" stroke="#B32242" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M28 26 Q50 18 72 26" stroke="#F3CE7F" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      {/* Stepped Altar Podium (Havan Kund) */}
      <path d="M34 58 L66 58 L63 52 L37 52 Z" fill="#8C531E" />
      <path d="M38 52 L62 52 L60 48 L40 48 Z" fill="#C87F28" />
      <path d="M42 48 L58 48 L56 45 L44 45 Z" fill="#E5A93C" />
      {/* Sacred Holy Flame (Agni) */}
      <path d="M50 28 C45 35, 43 40, 46 45 C48 47, 52 47, 54 45 C57 40, 55 35, 50 28 Z" fill="#FF4D4D" />
      <path d="M50 33 C47 38, 46 41, 48 44 C49 45, 51 45, 52 44 C54 41, 53 38, 50 33 Z" fill="#FFA500" />
      <circle cx="50" cy="42" r="3" fill="#FFEE55" />
    </svg>
  );
}

function ReceptionIcon() {
  return (
    <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Illuminated Entry Glow */}
      <circle cx="50" cy="44" r="28" fill="#FFF6F0" />
      {/* Grand Archway with fairy-light dots */}
      <path d="M28 62 L28 42 C28 26, 72 26, 72 42 L72 62" stroke="#BA5C27" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
      <path d="M32 62 L32 43 C32 30, 68 30, 68 43 L68 62" stroke="#F3CE7F" strokeWidth="1" strokeDasharray="2 4" fill="none" opacity="0.75" />
      {/* Hanging Golden Lanterns */}
      <g transform="translate(38, 32)">
        <line x1="4" y1="0" x2="4" y2="8" stroke="#BA5C27" strokeWidth="1" />
        <rect x="1" y="8" width="6" height="8" rx="1.5" fill="#E5A93C" />
        <rect x="2.5" y="9.5" width="3" height="5" fill="#FFF2B2" />
        <circle cx="4" cy="12" r="6" fill="#FAD15C" opacity="0.3" />
      </g>
      <g transform="translate(54, 32)">
        <line x1="4" y1="0" x2="4" y2="8" stroke="#BA5C27" strokeWidth="1" />
        <rect x="1" y="8" width="6" height="8" rx="1.5" fill="#E5A93C" />
        <rect x="2.5" y="9.5" width="3" height="5" fill="#FFF2B2" />
        <circle cx="4" cy="12" r="6" fill="#FAD15C" opacity="0.3" />
      </g>
    </svg>
  );
}

const CEREMONIES = [
  {
    id: 'haldi',
    title: 'HALDI',
    quote: '"A little sunshine before the celebrations"',
    date: 'FRIDAY, 18 DECEMBER 2026',
    time: '11:00 am',
    className: 'card-haldi',
    Icon: HaldiIcon,
  },
  {
    id: 'mehendi',
    title: 'MEHENDI',
    quote: '"Patterns of love, laughter, and forever"',
    date: 'FRIDAY, 18 DECEMBER 2026',
    time: '6:00 pm',
    className: 'card-mehendi',
    Icon: MehendiIcon,
  },
  {
    id: 'sangeet',
    title: 'SANGEET',
    quote: '"An evening of music and memories"',
    date: 'SATURDAY, 19 DECEMBER 2026',
    time: '7:30 pm',
    className: 'card-sangeet',
    Icon: SangeetIcon,
  },
  {
    id: 'wedding',
    title: 'WEDDING',
    quote: '"The day our forever begins"',
    date: 'SUNDAY, 20 DECEMBER 2026',
    time: '7:00 pm',
    className: 'card-wedding',
    Icon: WeddingIcon,
  },
  {
    id: 'reception',
    title: 'RECEPTION',
    quote: '"Let us celebrate together"',
    date: 'MONDAY, 21 DECEMBER 2026',
    time: '7:30 pm',
    className: 'card-reception',
    Icon: ReceptionIcon,
  },
];

export default function CeremonyCards() {
  const [isVisible, setIsVisible] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    if (wrapperRef.current) {
      observer.observe(wrapperRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`ceremony-grid-wrapper ${isVisible ? 'section-entered' : ''}`}
    >
      <div className="ceremony-section-header">
        <div className="ceremony-subtitle">ITINERARY OF JOY</div>
        <h2 className="ceremony-main-title">Wedding Celebrations</h2>
      </div>

      <div className="ceremony-cards-grid">
        {CEREMONIES.map((c, index) => {
          return (
            <div
              key={c.id}
              className={`ceremony-card ${c.className} ${isVisible ? 'card-entered' : ''}`}
              style={{ '--card-delay': `${index * 0.12 + 0.1}s` }}
            >
              {/* Ornate Gold Image Border Frame */}
              <div className="card-border-overlay" aria-hidden="true" />

              {/* Title & Quote Group */}
              <div className="ceremony-header-group">
                <h3 className="ceremony-title">{c.title}</h3>
                <div className="ceremony-card-flourish" aria-hidden="true">❦</div>
                <p className="ceremony-quote">{c.quote}</p>
              </div>

              {/* Date, Time & Action Group */}
              <div className="ceremony-footer-group">
                <div className="ceremony-datetime">
                  {c.date} • {c.time}
                </div>

                <button
                  type="button"
                  className="ceremony-explore-btn"
                  aria-label={`Explore ${c.title} ceremony`}
                >
                  EXPLORE CEREMONY →
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

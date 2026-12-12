import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import floorCornerLeft from '../assets/gallery/corner-bottom-left.png';
import floorCornerRight from '../assets/gallery/corner-bottom-right.png';
import headerRosette from '../assets/blessings/header-rosette.png';
import dividerHeart from '../assets/blessings/divider-heart.png';
import dividerDiamond from '../assets/blessings/divider-diamond.png';
import plaqueHanging from '../assets/blessings/plaque-hanging.png';
import iconStarImg from '../assets/blessings/icon-star.png';
import petal1 from '../assets/blessings/petal-1.png';
import petal2 from '../assets/blessings/petal-2.png';
import petal3 from '../assets/blessings/petal-3.png';
import doveMotion from '../assets/blessings/dove-motion.webp';
import doveStill from '../assets/blessings/dove-still.webp';
import fountainMotion from '../assets/blessings/fountain-motion.webp';
import fountainStill from '../assets/blessings/fountain-still.webp';
import fountainFlowerBed from '../assets/blessings/fountain-flower-bed.webp';
import './BlessingsSection.css';

const INITIAL_BLESSINGS = [
  {
    id: 'b-1',
    author: 'The Kapoor Family',
    message: 'Wishing you both a lifetime of happiness and togetherness.',
  },
  {
    id: 'b-2',
    author: 'Priya & Arjun',
    message: 'May your life together be filled with love, laughter, and endless joy.',
  },
  {
    id: 'b-3',
    author: 'Mehta Family',
    message: 'A beautiful journey ahead! Stay blessed always.',
  },
  {
    id: 'b-4',
    author: 'Auntie Sunita & Uncle Raj',
    message: 'May your home always glow with warmth, kindness, and grace.',
  },
  {
    id: 'b-5',
    author: 'Rohan & Meera',
    message: 'Here is to golden mornings, quiet evenings, and a love that deepens every year.',
  },
  {
    id: 'b-6',
    author: 'Grandma Rose',
    message: 'Always hold hands, forgive gently, and cherish every small moment.',
  },
  {
    id: 'b-7',
    author: 'David & Elena',
    message: 'So overjoyed to celebrate your forever under the summer sky!',
  },
  {
    id: 'b-8',
    author: 'Neha Sharma',
    message: 'Two kindred hearts, one radiant future. Wishing you timeless romance.',
  },
  {
    id: 'b-9',
    author: 'Vikram Singh',
    message: 'May every season bring new adventures and laughter to your table.',
  },
  {
    id: 'b-10',
    author: 'The Fernandez Family',
    message: 'Blessings of peace, prosperity, and unending joy as you begin this chapter.',
  },
];

const FLIGHT_LANES = [0, 1, 2];

const AMBIENT_PETALS = [
  { id: 'bp1', src: petal1, className: 'blessings-petal blessings-petal--1' },
  { id: 'bp2', src: petal2, className: 'blessings-petal blessings-petal--2' },
  { id: 'bp3', src: petal3, className: 'blessings-petal blessings-petal--3' },
  { id: 'bp4', src: petal1, className: 'blessings-petal blessings-petal--4' },
  { id: 'bp5', src: petal2, className: 'blessings-petal blessings-petal--5' },
  { id: 'bp6', src: petal3, className: 'blessings-petal blessings-petal--6' },
];

export default function BlessingsSection({ isActive }) {
  const sectionRef = useRef(null);
  const skyRef = useRef(null);
  const carrierRefs = useRef([]);
  const flightTweenRef = useRef(null);
  const flightPlayingRef = useRef(false);
  const blessingsRef = useRef(INITIAL_BLESSINGS);
  const queueCursorRef = useRef(FLIGHT_LANES.length);
  const priorityQueueRef = useRef([]);

  const [blessings, setBlessings] = useState(INITIAL_BLESSINGS);
  const [laneMessages, setLaneMessages] = useState(() =>
    FLIGHT_LANES.map((_, idx) => INITIAL_BLESSINGS[idx % INITIAL_BLESSINGS.length]),
  );
  const [nameInput, setNameInput] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [justPosted, setJustPosted] = useState(false);
  const [isWallOpen, setIsWallOpen] = useState(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    blessingsRef.current = blessings;
  }, [blessings]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!isActive || !section || !('IntersectionObserver' in window)) {
      setIsInView(Boolean(isActive));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.08 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [isActive]);

  useEffect(() => {
    if (!isWallOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsWallOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isWallOpen]);

  useLayoutEffect(() => {
    const sky = skyRef.current;
    if (!sky) return undefined;

    const media = gsap.matchMedia();
    media.add(
      {
        mobile: '(max-width: 58rem)',
        animate: '(prefers-reduced-motion: no-preference)',
      },
      ({ conditions }) => {
        if (!conditions.animate) return;

        const count = conditions.mobile ? 2 : FLIGHT_LANES.length;
        const carriers = carrierRefs.current.slice(0, count);
        const position = carriers.map((carrier) => ({
          carrier,
          setX: gsap.quickSetter(carrier, 'x', 'px'),
          setY: gsap.quickSetter(carrier, 'y', 'px'),
        }));
        const clock = { progress: 0 };
        const previousProgress = [];

        function assignNextBlessing(index) {
          const list = blessingsRef.current;
          const next = priorityQueueRef.current.shift() ?? list[queueCursorRef.current++ % list.length];
          setLaneMessages((messages) => messages.map((message, i) => i === index ? next : message));
        }

        function renderFlight() {
          const width = position[0].carrier.offsetWidth;
          const start = -width - 24;
          const end = sky.clientWidth + width * 0.45 + 24;

          position.forEach(({ setX, setY }, index) => {
            const progress = (clock.progress + (count - index - 0.5) / count) % 1;
            if (previousProgress[index] - progress > 0.5) assignNextBlessing(index);
            previousProgress[index] = progress;
            setX(start + (end - start) * progress);
            setY(40 + (index % 2) * 14 + Math.sin(progress * Math.PI * 2) * 5);
          });
        }

        renderFlight();
        flightTweenRef.current = gsap.to(clock, {
          progress: 1,
          duration: conditions.mobile ? 15 : 22.5,
          ease: 'none',
          repeat: -1,
          paused: !flightPlayingRef.current,
          onUpdate: renderFlight,
        });

        return () => {
          flightTweenRef.current = null;
          for (const carrier of carriers) gsap.set(carrier, { clearProps: 'transform' });
        };
      },
      sky,
    );

    return () => media.revert();
  }, []);

  useEffect(() => {
    const shouldPlay = isActive && isInView;
    flightPlayingRef.current = shouldPlay;
    flightTweenRef.current?.paused(!shouldPlay);
  }, [isActive, isInView]);

  function handleCarrierHover(isHovering) {
    flightTweenRef.current?.timeScale(isHovering ? 0.22 : 1);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = nameInput.trim();
    const trimmedMsg = messageInput.trim();
    if (!trimmedName || !trimmedMsg) return;

    const newBlessing = {
      id: `b-user-${Date.now()}`,
      author: trimmedName,
      message: trimmedMsg,
    };

    setBlessings((prev) => [newBlessing, ...prev]);
    priorityQueueRef.current.unshift(newBlessing);
    setNameInput('');
    setMessageInput('');
    setJustPosted(true);
    window.setTimeout(() => setJustPosted(false), 3800);
  }

  const featuredWallBlessings = blessings.slice(0, 2);

  return (
    <section
      className="blessings-section"
      ref={sectionRef}
      id="blessings"
      aria-labelledby="blessings-title"
      data-in-view={isActive && isInView}
    >
      {/* Top Hanging Floral Corners */}
      <div className="blessings-corners" aria-hidden="true">
        <span className="blessings-corner blessings-corner--tl" />
        <span className="blessings-corner blessings-corner--tr" />
      </div>

      {/* Drifting Petals */}
      <div className="blessings-petals" aria-hidden="true">
        {AMBIENT_PETALS.map((petal) => (
          <img key={petal.id} className={petal.className} src={petal.src} alt="" />
        ))}
      </div>

      {/* Section Header */}
      <header className="blessings-header">
        <img className="blessings-rosette" src={headerRosette} alt="" width="105" height="37" />
        <p className="blessings-eyebrow">
          <span className="blessings-eyebrow-line" aria-hidden="true" />
          <span>BLESSINGS</span>
          <span className="blessings-eyebrow-line" aria-hidden="true" />
        </p>
        <h2 id="blessings-title">Your Blessings</h2>
        <p className="blessings-subtitle">
          Share your heartfelt wishes and blessings for our new journey together.
        </p>
        <img className="blessings-divider-heart" src={dividerHeart} alt="" width="189" height="25" />
      </header>

      {/* Flying Doves Sky Zone (above the waterfall fountain) */}
      <div className="blessings-sky" ref={skyRef} aria-label="Flying blessing messages">
        <div className="blessings-flight-band">
          {FLIGHT_LANES.map((index) => {
            const item = laneMessages[index];
            return (
              <article
                key={index}
                className={`blessing-carrier blessing-carrier--lane-${index}`}
                ref={(el) => {
                  carrierRefs.current[index] = el;
                }}
                onMouseEnter={() => handleCarrierHover(true)}
                onMouseLeave={() => handleCarrierHover(false)}
              >
                <div className="blessing-plaque-wrap">
                  <img
                    className="blessing-plaque-bg"
                    src={plaqueHanging}
                    alt=""
                    width="307"
                    height="210"
                  />
                  <div className="blessing-plaque-content">
                    <p className="blessing-plaque-quote">“{item.message}”</p>
                    <span className="blessing-plaque-author">{item.author}</span>
                  </div>
                </div>

                <div className="blessing-dove-wrap" aria-hidden="true">
                  <picture>
                    {isActive && isInView && (
                      <source media="(prefers-reduced-motion: no-preference)" srcSet={doveMotion} />
                    )}
                    <img className="blessing-dove-img" src={doveStill} alt="" width="480" height="512" />
                  </picture>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lower 3-Column Interactive Stage: Form | Fountain | Wall */}
      <div className="blessings-stage-grid">
        {/* Left Card: Send Your Blessings */}
        <div className="blessings-panel blessings-panel--form">
          <div className="blessings-panel-inner">
            <h3 className="blessings-panel-title">
              <span aria-hidden="true">✦</span>
              <span>SEND YOUR BLESSINGS</span>
              <span aria-hidden="true">✦</span>
            </h3>

            <form className="blessings-form" onSubmit={handleSubmit}>
              <label className="blessings-field">
                <span className="blessings-field-label">YOUR NAME</span>
                <span className="blessings-input-shell">
                  <span className="blessings-field-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                      <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2.25c-4.14 0-7.5 2.01-7.5 4.5V20h15v-1.25c0-2.49-3.36-4.5-7.5-4.5Z" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Enter your name..."
                    maxLength={40}
                    required
                  />
                </span>
              </label>

              <label className="blessings-field">
                <span className="blessings-field-label">YOUR BLESSING</span>
                <span className="blessings-input-shell blessings-input-shell--textarea">
                  <span className="blessings-field-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25Zm17.71-10.21a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82Z" />
                    </svg>
                  </span>
                  <textarea
                    rows={3}
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="Write your blessings here..."
                    maxLength={140}
                    required
                  />
                </span>
              </label>

              <button type="submit" className="blessings-submit-btn">
                <span className="blessings-submit-label">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                  <span>{justPosted ? 'Blessing Sent to Sky!' : 'Post Blessing'}</span>
                </span>
              </button>
            </form>
          </div>
        </div>

        {/* Center Focal Piece: Animated Floral Fountain */}
        <div className="blessings-fountain-wrap" aria-hidden="true">
          <div className="blessings-fountain-aura" />
          <img
            className="blessings-fountain-flower-bed"
            src={fountainFlowerBed}
            alt=""
            width="626"
            height="190"
          />
          <picture>
            {isActive && isInView && (
              <source media="(prefers-reduced-motion: no-preference)" srcSet={fountainMotion} />
            )}
            <img className="blessings-fountain-img" src={fountainStill} alt="" width="495" height="470" />
          </picture>
        </div>

        {/* Right Card: Blessings Wall */}
        <div className="blessings-panel blessings-panel--wall">
          <div className="blessings-panel-inner">
            <div className="blessings-wall-header">
              <h3 className="blessings-panel-title">
                <span aria-hidden="true">✦</span>
                <span>BLESSINGS WALL</span>
              </h3>
              <div className="blessings-wishes-badge">
                <span aria-hidden="true">♥</span>
                <span>{blessings.length} Wishes</span>
              </div>
            </div>

            <div className="blessings-wall-list">
              {featuredWallBlessings.map((item, idx) => (
                <React.Fragment key={item.id}>
                  <div className="blessings-wall-item">
                    <div className="blessings-wall-text">
                      <p className="blessings-wall-quote">“{item.message}”</p>
                      <span className="blessings-wall-author">{item.author}</span>
                    </div>
                    <img
                      className="blessings-wall-star"
                      src={iconStarImg}
                      alt=""
                      width="35"
                      height="35"
                      aria-hidden="true"
                    />
                  </div>
                  {idx === 0 && (
                    <img
                      className="blessings-wall-divider"
                      src={dividerDiamond}
                      alt=""
                      width="177"
                      height="20"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>

            <button
              type="button"
              className="blessings-view-all-btn"
              onClick={() => setIsWallOpen(true)}
            >
              <span>View All Wishes</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Corner Florals */}
      <div className="blessings-floor-florals" aria-hidden="true">
        <img className="blessings-floor-cluster" src={floorCornerLeft} alt="" />
        <img className="blessings-floor-cluster" src={floorCornerRight} alt="" />
      </div>

      {/* Full Blessings Wall Modal */}
      {isWallOpen && (
        <div
          className="blessings-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blessings-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsWallOpen(false);
          }}
        >
          <div className="blessings-modal">
            <div className="blessings-modal-head">
              <h3 id="blessings-modal-title">All Blessings ({blessings.length})</h3>
              <button
                type="button"
                className="blessings-modal-close"
                aria-label="Close blessings wall"
                onClick={() => setIsWallOpen(false)}
              >
                ✕
              </button>
            </div>
            <ul className="blessings-modal-list">
              {blessings.map((item) => (
                <li key={item.id} className="blessings-modal-item">
                  <p>“{item.message}”</p>
                  <span>— {item.author}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}

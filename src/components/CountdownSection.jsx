import { useEffect, useRef, useState } from 'react';
import clock from '../assets/countdown/floral-clock.webp';
import hourHand from '../assets/countdown/clock-hour-hand.webp';
import minuteHand from '../assets/countdown/clock-minute-hand.webp';
import archLeft from '../assets/countdown/garden-arch-left.webp';
import archRight from '../assets/countdown/garden-arch-right.webp';
import lanternLarge from '../assets/countdown/garden-lantern-large.webp';
import lanternSmall from '../assets/countdown/garden-lantern-small.webp';
import gardenLanterns from '../assets/countdown/garden-lanterns.webp';
import hangingLantern from '../assets/countdown/garden-hanging-lantern.webp';
import leftLanterns from '../assets/families/left-lanterns.webp';
import rightLanterns from '../assets/families/right-lanterns.webp';
import butterflyFlourish from '../assets/countdown/garden-butterfly-flourish.webp';
import WeddingSwing from './WeddingSwing';
import CurtainReveal from './CurtainReveal';
import { getInvitationAnchor } from './InvitationLayer';
import './ShootingStars.css';
import './CountdownSection.css';

// The main invitation lists July 24, 2029 at 5 p.m. in Hopland, California.
const weddingTime = Date.parse('2029-07-24T17:00:00-07:00');
const units = [
  { label: 'Days', seconds: 86400 },
  { label: 'Hours', seconds: 3600, limit: 24 },
  { label: 'Minutes', seconds: 60, limit: 60 },
];

const lightTiles = [-3, -2, -1, 0, 1, 2, 3];
const flowerBedTiles = [-3, -2, -1, 0, 1, 2, 3];

export default function CountdownSection({ isActive }) {
  const sectionRef = useRef(null);
  const [now, setNow] = useState(() => new Date());
  const [curtainsOpen, setCurtainsOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isActive) return;

    if (!('IntersectionObserver' in window)) {
      setCurtainsOpen(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setCurtainsOpen(open => open
        ? entry.intersectionRatio >= 0.86
        : entry.intersectionRatio >= 0.92);
    }, { threshold: [0.86, 0.92] });

    observer.observe(getInvitationAnchor(sectionRef.current));
    return () => observer.disconnect();
  }, [isActive]);

  const remaining = Math.max(0, Math.ceil((weddingTime - now.getTime()) / 1000));
  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hourAngle = (now.getHours() % 12) * 30 + minutes / 2;

  return (
    <section className="wedding-swing-section" aria-labelledby="countdown-title" ref={sectionRef}>
      <CurtainReveal isOpen={curtainsOpen} />
      <div className="wedding-garden-accents" aria-hidden="true">
        {curtainsOpen && (
          <div className="wedding-sky-streaks">
            <span className="shooting-star" />
            <span className="shooting-star" />
            <span className="shooting-star" />
          </div>
        )}
        <div className="wedding-garden-lights-bar">
          {lightTiles.map(offset => (
            <span
              key={offset}
              className={`wedding-garden-lights-tile${Math.abs(offset) % 2 === 1 ? ' wedding-garden-lights-tile--mirrored' : ''}`}
            />
          ))}
        </div>
        <img className="wedding-top-lanterns wedding-top-lanterns--left" src={leftLanterns} alt="" />
        <img className="wedding-top-lanterns wedding-top-lanterns--right" src={rightLanterns} alt="" />
        <img className="wedding-top-lantern wedding-top-lantern--center-left" src={hangingLantern} alt="" />
        <img className="wedding-top-lantern wedding-top-lantern--center-right" src={hangingLantern} alt="" />

        <div className="wedding-golden-flow">
          <svg className="wedding-golden-flow-svg" viewBox="0 0 1440 300" preserveAspectRatio="none">
            <defs>
              <linearGradient id="golden-flow-left" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#ffcf70" stopOpacity="0" />
                <stop offset="18%" stopColor="#ffd782" stopOpacity="0.52" />
                <stop offset="55%" stopColor="#e8bd6a" stopOpacity="0.28" />
                <stop offset="92%" stopColor="#e8bd6a" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#e8bd6a" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="golden-flow-right" x1="100%" y1="50%" x2="0%" y2="50%">
                <stop offset="0%" stopColor="#ffcf70" stopOpacity="0" />
                <stop offset="18%" stopColor="#ffd782" stopOpacity="0.52" />
                <stop offset="55%" stopColor="#e8bd6a" stopOpacity="0.28" />
                <stop offset="92%" stopColor="#e8bd6a" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#e8bd6a" stopOpacity="0" />
              </linearGradient>
              <filter id="golden-flow-blur" x="-15%" y="-50%" width="130%" height="200%">
                <feGaussianBlur stdDeviation="14" />
              </filter>
              <filter id="golden-flow-silk" x="-15%" y="-50%" width="130%" height="200%">
                <feGaussianBlur stdDeviation="4.5" />
              </filter>
            </defs>
            <g filter="url(#golden-flow-blur)">
              <path d="M110 215 Q360 275 700 248 Q450 225 160 170 Z" fill="url(#golden-flow-left)" />
              <path d="M175 245 Q430 282 720 258 Q455 258 205 220 Z" fill="url(#golden-flow-left)" opacity="0.85" />
              <path d="M1330 215 Q1080 275 740 248 Q990 225 1280 170 Z" fill="url(#golden-flow-right)" />
              <path d="M1265 245 Q1010 282 720 258 Q985 258 1235 220 Z" fill="url(#golden-flow-right)" opacity="0.85" />
            </g>
            <g filter="url(#golden-flow-silk)" opacity="0.72">
              <path d="M165 228 Q410 264 675 248" fill="none" stroke="url(#golden-flow-left)" strokeWidth="7" strokeLinecap="round" />
              <path d="M265 248 Q465 272 688 256" fill="none" stroke="url(#golden-flow-left)" strokeWidth="4" strokeLinecap="round" />
              <path d="M1275 228 Q1030 264 765 248" fill="none" stroke="url(#golden-flow-right)" strokeWidth="7" strokeLinecap="round" />
              <path d="M1175 248 Q975 272 752 256" fill="none" stroke="url(#golden-flow-right)" strokeWidth="4" strokeLinecap="round" />
            </g>
          </svg>
        </div>

        <div className="wedding-side-door wedding-side-door--left">
          <span className="wedding-side-door-glow" />
          <img className="wedding-side-door-arch" src={archLeft} alt="" width="578" height="687" />
          <img className="wedding-side-door-lantern wedding-side-door-lantern--outer" src={lanternLarge} alt="" width="208" height="253" />
          <img className="wedding-side-door-lantern wedding-side-door-lantern--inner" src={lanternSmall} alt="" width="182" height="251" />
          <img className="wedding-side-door-butterfly wedding-side-door-butterfly--top" src={butterflyFlourish} alt="" width="714" height="491" />
        </div>

        <div className="wedding-side-door wedding-side-door--right">
          <span className="wedding-side-door-glow" />
          <img className="wedding-side-door-arch" src={archRight} alt="" width="586" height="687" />
          <img className="wedding-side-door-lantern wedding-side-door-lantern--outer" src={lanternLarge} alt="" width="208" height="253" />
          <img className="wedding-side-door-lantern wedding-side-door-lantern--inner" src={lanternSmall} alt="" width="182" height="251" />
          <img className="wedding-side-door-butterfly wedding-side-door-butterfly--top" src={butterflyFlourish} alt="" width="714" height="491" />
        </div>

        <img className="wedding-swing-lanterns wedding-swing-lanterns--left" src={gardenLanterns} alt="" width="390" height="253" />
        <img className="wedding-swing-lanterns wedding-swing-lanterns--right" src={gardenLanterns} alt="" width="390" height="253" />

        <span className="wedding-garden-flourish" />
        <span className="wedding-garden-lanterns" />
      </div>
      <div className="wedding-countdown">
        <h2 id="countdown-title">Counting the days</h2>
        <div className="wedding-countdown-clockwork">
          <div className="wedding-clock" aria-hidden="true">
            <img src={clock} alt="" width="777" height="1497" />
            <img className="wedding-clock-hand wedding-clock-hour" src={hourHand} alt="" style={{ rotate: `${hourAngle}deg` }} />
            <img className="wedding-clock-hand wedding-clock-minute" src={minuteHand} alt="" style={{ rotate: `${minutes * 6}deg` }} />
            <img className="wedding-clock-hand wedding-clock-second" src={minuteHand} alt="" style={{ rotate: `${seconds * 6}deg` }} />
            <span className="wedding-clock-pin" />
          </div>
          <div className="wedding-countdown-frame">
            <dl className="wedding-countdown-units" role="timer">
              {units.map(({ label, limit, seconds: unitSeconds }) => {
                const total = Math.floor(remaining / unitSeconds);
                const value = limit ? total % limit : total;
                return (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{String(value).padStart(2, '0')}</dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
        <p className="wedding-countdown-welcome">We await your arrival</p>
      </div>
      <WeddingSwing />
      <div className="wedding-flower-bed" aria-hidden="true">
        {flowerBedTiles.map(offset => (
          <span
            key={offset}
            className={`wedding-flower-bed-tile${Math.abs(offset) % 2 === 1 ? ' wedding-flower-bed-tile--mirrored' : ''}`}
          />
        ))}
      </div>
    </section>
  );
}

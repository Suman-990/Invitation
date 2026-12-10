import { useEffect, useRef, useState } from 'react';
import clock from '../assets/countdown/floral-clock.webp';
import hourHand from '../assets/countdown/clock-hour-hand.webp';
import minuteHand from '../assets/countdown/clock-minute-hand.webp';
import WeddingSwing from './WeddingSwing';
import CurtainReveal from './CurtainReveal';
import './CountdownSection.css';

// The main invitation lists July 24, 2029 at 5 p.m. in Hopland, California.
const weddingTime = Date.parse('2029-07-24T17:00:00-07:00');
const units = [
  { label: 'Days', seconds: 86400 },
  { label: 'Hours', seconds: 3600, limit: 24 },
  { label: 'Minutes', seconds: 60, limit: 60 },
];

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

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [isActive]);

  const remaining = Math.max(0, Math.ceil((weddingTime - now.getTime()) / 1000));
  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hourAngle = (now.getHours() % 12) * 30 + minutes / 2;

  return (
    <section className="wedding-swing-section" id="countdown" aria-labelledby="countdown-title" ref={sectionRef}>
      <CurtainReveal isOpen={curtainsOpen} />
      <div className="wedding-countdown">
        <p className="wedding-countdown-welcome">We await your arrival</p>
        <div className="wedding-countdown-clockwork">
          <div className="wedding-clock" aria-hidden="true">
            <img src={clock} alt="" width="777" height="1497" />
            <img className="wedding-clock-hand wedding-clock-hour" src={hourHand} alt="" style={{ rotate: `${hourAngle}deg` }} />
            <img className="wedding-clock-hand wedding-clock-minute" src={minuteHand} alt="" style={{ rotate: `${minutes * 6}deg` }} />
            <img className="wedding-clock-hand wedding-clock-second" src={minuteHand} alt="" style={{ rotate: `${seconds * 6}deg` }} />
            <span className="wedding-clock-pin" />
          </div>
          <dl className="wedding-countdown-frame" role="timer">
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
        <h2 id="countdown-title">Forever Begins In</h2>
      </div>
      <WeddingSwing />
    </section>
  );
}

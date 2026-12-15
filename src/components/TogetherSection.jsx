import React, { useEffect, useRef } from 'react';
import illustration from '../assets/together-and-forever.webp';
import { getInvitationAnchor } from './InvitationLayer';
import './TogetherSection.css';

export default function TogetherSection({ isActive }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!isActive || !('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const section = sectionRef.current;
    section.dataset.reveal = 'pending';
    let mostlyVisible = false;
    let settleTimer;

    function scheduleReveal() {
      window.clearTimeout(settleTimer);
      if (mostlyVisible) {
        settleTimer = window.setTimeout(() => {
          section.dataset.reveal = 'visible';
          observer.disconnect();
          window.removeEventListener('scroll', scheduleReveal);
        }, 150);
      }
    }

    const threshold = Math.min(0.65, window.innerHeight / section.offsetHeight * 0.8);
    const observer = new IntersectionObserver(([entry]) => {
      mostlyVisible = entry.isIntersecting && entry.intersectionRatio >= threshold;
      scheduleReveal();
    }, { threshold });

    window.addEventListener('scroll', scheduleReveal, { passive: true });
    observer.observe(getInvitationAnchor(section));
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleReveal);
      window.clearTimeout(settleTimer);
      delete section.dataset.reveal;
    };
  }, [isActive]);

  function replayAnimation() {
    const section = sectionRef.current;
    if (section.dataset.reveal !== 'visible') return;

    section.dataset.reveal = 'pending';
    // Commit the reset so the browser restarts every animation in the sequence.
    section.getBoundingClientRect();
    section.dataset.reveal = 'visible';
  }

  return (
    <section className="together-section" ref={sectionRef} aria-labelledby="together-title">
      <div className="together-garland" aria-hidden="true">
        {[1, 0.76, 0.56, 0.4, 0.3, 0.25, 0.3, 0.4, 0.56, 0.76, 1].map((scale, index) => (
          <span
            className="hanging-garland"
            key={index}
            style={{ '--garland-scale': scale, '--garland-delay': `${-Math.abs(index - 5) * 0.25}s` }}
          />
        ))}
      </div>
      <h2 id="together-title">Together and Forever</h2>

      <div className="together-portrait">
        <p className="together-name together-name-bride">Jenifer Smith</p>
        <div className="together-artwork" role="img" aria-label="A bride and groom surrounded by flowering branches and waves">
          {['stems', 'upper-left', 'upper-right', 'lower-right'].map((part) => (
            <img
              className={`together-artwork-frame together-frame-${part}`}
              src="/circular-wreath.png"
              alt=""
              width="1200"
              height="1200"
              key={part}
            />
          ))}
          {['couple', 'left-branch', 'right-branch', 'waves'].map((layer) => (
            <div className={`together-artwork-layer together-artwork-${layer}`} key={layer}>
              <img src={illustration} alt="" width="736" height="736" />
            </div>
          ))}
        </div>
        <p className="together-name together-name-groom">Stephen Marthin</p>
      </div>

      <div className="together-date">
        <time dateTime="2029-07-24">24 July 2029</time>
      </div>
      <div className="together-flower-bed" aria-hidden="true">
        {Array.from({ length: 16 }, (_, index) => (
          <span
            className="together-flower-tile"
            key={index}
            style={{ '--flower-tile-index': index }}
          />
        ))}
      </div>
      <button
        className="together-replay"
        type="button"
        aria-label="Replay the Together and Forever animation"
        onClick={replayAnimation}
      />
    </section>
  );
}

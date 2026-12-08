import React, { useEffect, useRef } from 'react';
import illustration from '../assets/together-and-forever.webp';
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
    observer.observe(section);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleReveal);
      window.clearTimeout(settleTimer);
      delete section.dataset.reveal;
    };
  }, [isActive]);

  return (
    <section className="together-section" ref={sectionRef} aria-labelledby="together-title">
      <h2 id="together-title">Together and Forever</h2>

      <div className="together-artwork" role="img" aria-label="A bride and groom surrounded by flowering branches and waves">
        <img className="together-artwork-frame" src="/circular-wreath.png" alt="" width="1200" height="1200" />
        {['couple', 'left-branch', 'right-branch', 'waves'].map((layer) => (
          <div className={`together-artwork-layer together-artwork-${layer}`} key={layer}>
            <img src={illustration} alt="" width="736" height="736" />
          </div>
        ))}
      </div>

      <div className="together-date">
        <time dateTime="2029-07-24">24 July 2029</time>
      </div>
    </section>
  );
}

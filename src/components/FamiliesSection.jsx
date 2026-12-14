import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import brideFamily from '../assets/families/Minimal Family portrait; gift idea Custom family portrait; illustrated portrait ORDER NOW.jpeg';
import groomFamily from '../assets/families/_ (2).jpeg';
import crest from '../assets/families/crest.webp';
import familySeparator from '../assets/families/family-separator.webp';
import detailFrame from '../assets/families/detail-frame.webp';
import fatherIcon from '../assets/families/detail-father.webp';
import motherIcon from '../assets/families/detail-mother.webp';
import siblingsIcon from '../assets/families/detail-siblings.webp';
import detailFlourish from '../assets/families/detail-flourish.webp';
import './FamiliesSection.css';

const families = [
  {
    id: 'bride',
    title: 'The Bride’s Family',
    photo: brideFamily,
    alt: 'Illustrated portrait of the bride’s family',
    introduction: 'The family whose love helped shape her journey.',
    memberNames: { father: '', mother: '', siblings: '' },
    description: 'With gentle encouragement and a home full of warmth, they’ve cheered her on through every new beginning.',
  },
  {
    id: 'groom',
    title: 'The Groom’s Family',
    photo: groomFamily,
    alt: 'Illustrated portrait of the groom’s family',
    introduction: 'The family that’s stood by him through every season.',
    memberNames: { father: '', mother: '', siblings: '' },
    description: 'Through shared laughter, steady support, and countless little acts of love, they’ve been by his side at every step.',
  },
];

const familyRoles = [
  { id: 'father', label: 'Father', icon: fatherIcon },
  { id: 'mother', label: 'Mother', icon: motherIcon },
  { id: 'siblings', label: 'Siblings', icon: siblingsIcon },
];

function RevealedText({ text, delay = 0 }) {
  const interval = Math.min(18, 780 / text.length);
  let offset = 0;

  return text.split(/(\s+)/).map((word) => {
    const start = offset;
    offset += word.length;

    if (/^\s+$/.test(word)) return word;

    return (
      <span className="families-type-word" key={start}>
        {Array.from(word, (letter, index) => (
          <span
            key={index}
            className="families-type-letter"
            style={{ '--letter-delay': `${delay + (start + index) * interval}ms` }}
          >
            {letter}
          </span>
        ))}
      </span>
    );
  });
}

export default function FamiliesSection() {
  const [selectedFamily, setSelectedFamily] = useState(null);
  const [hasEntered, setHasEntered] = useState(false);
  const section = useRef(null);
  const trigger = useRef(null);
  const backButton = useRef(null);

  useEffect(() => {
    if (!section.current || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHasEntered(true);
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (selectedFamily) {
      backButton.current?.focus({ preventScroll: true });
    } else if (trigger.current) {
      document.getElementById(trigger.current)?.focus({ preventScroll: true });
      trigger.current = null;
    }
  }, [selectedFamily]);

  function openFamily(family, event) {
    trigger.current = event.currentTarget.id;
    setSelectedFamily(family);
  }

  return (
    <section
      ref={section}
      className={`families-section${hasEntered ? ' families-entered' : ''}`}
      id="families"
      aria-labelledby="families-title"
      onKeyDown={(event) => {
        if (selectedFamily && event.key === 'Escape') {
          event.preventDefault();
          setSelectedFamily(null);
        }
      }}
    >
      <div className="families-corner families-corner--left" aria-hidden="true" />
      <div className="families-corner families-corner--right" aria-hidden="true" />

      {selectedFamily ? (
        <>
          <header className={`families-heading families-detail-heading families-card--${selectedFamily.id}`}>
            <div className="families-detail-emblem" aria-hidden="true">
              <span className="families-detail-icon" />
            </div>
            <h2 id="families-title"><RevealedText text={selectedFamily.title} delay={160} /></h2>
            <p><RevealedText text={selectedFamily.introduction} delay={450} /></p>
          </header>

          <div className="families-detail">
            <div className="families-detail-stage">
              <div className="families-detail-portrait">
                <div className={`families-detail-photo families-detail-photo--${selectedFamily.id}`}>
                  <img src={selectedFamily.photo} alt={selectedFamily.alt} width="736" height="736" />
                </div>
                <img className="families-detail-frame" src={detailFrame} alt="" width="694" height="419" />
                <span className="families-frame-blooms" aria-hidden="true" />
              </div>
            </div>

            <section className="families-members" aria-labelledby="families-members-title">
              <h3 id="families-members-title">Family Members</h3>
              <ul>
                {familyRoles.map(({ id, label, icon }) => (
                  <li key={id}>
                    <img src={icon} alt="" />
                    <span>{label}</span>
                    <span className="families-member-name">{selectedFamily.memberNames[id] || 'Name to be added'}</span>
                  </li>
                ))}
              </ul>
            </section>
            <footer className="families-detail-footer">
              <img src={detailFlourish} alt="" />
              <button
                className="families-back"
                type="button"
                ref={backButton}
                onClick={() => setSelectedFamily(null)}
              >
                <span aria-hidden="true">←</span> Back to both families
              </button>
            </footer>
          </div>
        </>
      ) : (
        <>
          <header className="families-heading">
            <h2 id="families-title"><RevealedText text="Meet the Bride &amp; Groom’s Family" delay={120} /></h2>
            <p><RevealedText text="Meet the people whose love brought us here." delay={370} /></p>
          </header>

          <div className="families-list">
            {families.map((family, index) => (
              <Fragment key={family.id}>
                <article className={`families-card families-card--${family.id}`}>
                  <div className="families-portrait">
                    <img src={family.photo} alt={family.alt} loading="lazy" width="736" height="736" />
                    <span className="families-frame-blooms" aria-hidden="true" />
                  </div>
                  <div className="families-card-copy">
                    <div className="families-card-text">
                      <span className="families-card-bar" aria-hidden="true" />
                      <h3 id={`family-title-${family.id}`}><RevealedText text={family.title} delay={family.id === 'bride' ? 350 : 500} /></h3>
                      <p><RevealedText text={family.description} delay={family.id === 'bride' ? 590 : 740} /></p>
                      <span className="families-card-bar families-card-bar--bottom" aria-hidden="true" />
                    </div>
                    <span className="families-card-cta" aria-hidden="true">
                      <span className="families-card-cta-label">Tap to view</span>
                      <span className="families-card-cta-arrow">→</span>
                    </span>
                  </div>
                  <button
                    id={`open-${family.id}-family`}
                    type="button"
                    className="families-open"
                    aria-labelledby={`family-title-${family.id}`}
                    onClick={(event) => openFamily(family, event)}
                  />
                </article>
                {index === 0 && (
                  <img
                    className="families-separator"
                    src={familySeparator}
                    alt=""
                    width="602"
                    height="81"
                    aria-hidden="true"
                  />
                )}
              </Fragment>
            ))}
          </div>

          <img className="families-crest" src={crest} alt="" loading="lazy" />
        </>
      )}
    </section>
  );
}

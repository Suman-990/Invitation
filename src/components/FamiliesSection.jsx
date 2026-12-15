import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import brideFamily from '../assets/families/Minimal Family portrait; gift idea Custom family portrait; illustrated portrait ORDER NOW.jpeg';
import groomFamily from '../assets/families/_ (2).jpeg';
import crest from '../assets/families/crest.webp';
import familySeparator from '../assets/families/family-separator.webp';
import detailFrame from '../assets/families/detail-frame.webp';
import brideFatherPhoto from '../assets/families/bride-father.webp';
import brideMotherPhoto from '../assets/families/bride-mother.webp';
import brideSiblingsPhoto from '../assets/families/bride-siblings.webp';
import groomFatherPhoto from '../assets/families/groom-father.webp';
import groomMotherPhoto from '../assets/families/groom-mother.webp';
import groomSiblingsPhoto from '../assets/families/groom-siblings.webp';
import detailFlourish from '../assets/families/detail-flourish.webp';
import { getInvitationAnchor } from './InvitationLayer';
import './FamiliesSection.css';

const families = [
  {
    id: 'bride',
    title: 'The Bride’s Family',
    photo: brideFamily,
    alt: 'Illustrated portrait of the bride’s family',
    introduction: 'The family whose love helped shape her journey.',
    members: {
      father: { name: 'Robert Smith', photo: brideFatherPhoto },
      mother: { name: 'Claire Smith', photo: brideMotherPhoto },
      siblings: { name: 'Hannah & Luke Smith', photo: brideSiblingsPhoto },
    },
  },
  {
    id: 'groom',
    title: 'The Groom’s Family',
    photo: groomFamily,
    alt: 'Illustrated portrait of the groom’s family',
    introduction: 'The family that’s stood by him through every season.',
    members: {
      father: { name: 'Thomas Marthin', photo: groomFatherPhoto },
      mother: { name: 'Laura Marthin', photo: groomMotherPhoto },
      siblings: { name: 'Olivia & Ethan Marthin', photo: groomSiblingsPhoto },
    },
  },
];

const familyRoles = [
  { id: 'father', label: 'Father' },
  { id: 'mother', label: 'Mother' },
  { id: 'siblings', label: 'Siblings' },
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
    observer.observe(getInvitationAnchor(section.current));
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
      className={`families-section${hasEntered ? ' families-entered' : ''}${selectedFamily ? ' families-section--details' : ''}`}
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
            <div className="families-detail-scroll" role="region" aria-label="Family details" tabIndex={0}>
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
                  {familyRoles.flatMap(({ id, label }) => {
                    const entries = [selectedFamily.members[id]].flat().filter(Boolean);
                    return entries.map((member, index) => (
                      <li key={`${id}-${index}`}>
                        <img
                          src={member.photo}
                          alt={`Portrait of ${member.name}`}
                          width="512"
                          height="512"
                        />
                        <span>{label}</span>
                        <span className="families-member-name">{member.name}</span>
                      </li>
                    ));
                  })}
                </ul>
              </section>
            </div>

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
            <h2 id="families-title"><RevealedText text="Meet the Families" delay={120} /></h2>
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

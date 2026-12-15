import React, { useCallback, useEffect, useRef, useState } from 'react';
import venuePhoto from '../assets/venue/red-barn-ranch.webp';
import venueFrame from '../assets/venue/venue-frame.webp';
import venueBadge from '../assets/venue/venue-badge.webp';
import dividerLg from '../assets/venue/venue-divider-lg.webp';
import dividerSm from '../assets/venue/venue-divider-sm.webp';
import cardLeftFrame from '../assets/venue/venue-card-left.webp';
import cardRightFrame from '../assets/venue/venue-card-right.webp';
import lanternsLeft from '../assets/venue/venue-lanterns-left.webp';
import lanternsRight from '../assets/venue/venue-lanterns-right.webp';
import VenueFlightAnimation from './VenueFlightAnimation';
import VenueDirectionsFlight from './VenueDirectionsFlight';
import { getInvitationAnchor } from './InvitationLayer';
import './VenueSection.css';

const VENUE_DETAILS = {
  eyebrow: 'The Wedding Venue',
  name: 'Red Barn Ranch',
  tagline: 'Where Forever Begins',
  description: 'A beautiful setting for our families to gather and celebrate.',
  dateLabel: 'Wedding Date',
  dateValue: 'Tuesday, 24 July 2029',
  timeLabel: 'Ceremony Time',
  timeValue: '5:00 PM onwards',
  address: 'Hopland, California',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Red+Barn+Ranch+Hopland+California',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Red%20Barn%20Ranch%2C%20Hopland%2C%20California&t=&z=14&ie=UTF8&iwloc=&output=embed',
};

const CONTACTS = [
  {
    id: 'bride',
    name: 'Robert Smith',
    role: "Bride's father",
    phone: '+1 707 555 0148',
    tel: '+17075550148',
    frame: cardLeftFrame,
  },
  {
    id: 'groom',
    name: 'Thomas Marthin',
    role: "Groom's father",
    phone: '+1 707 555 0192',
    tel: '+17075550192',
    frame: cardRightFrame,
  },
];

function CalendarIcon() {
  return (
    <svg className="venue-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 9.5h17M8 3.2v3.3M16 3.2v3.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="8.5" cy="13.5" r="1" fill="currentColor" />
      <circle cx="12" cy="13.5" r="1" fill="currentColor" />
      <circle cx="15.5" cy="13.5" r="1" fill="currentColor" />
      <circle cx="8.5" cy="16.8" r="1" fill="currentColor" />
      <circle cx="12" cy="16.8" r="1" fill="currentColor" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg className="venue-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7.5v4.8l3.2 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg className="venue-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20.5s6-5.6 6-10.5a6 6 0 1 0-12 0c0 4.9 6 10.5 6 10.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.1" fill="currentColor" />
    </svg>
  );
}

function DirectionsIcon() {
  return (
    <svg className="venue-btn-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.5 3.8 3.6 10.7l7.2 2.5 2.5 7.2 7.2-16.6Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StopIcon() {
  return (
    <svg className="venue-btn-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg className="venue-copy-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="venue-copy-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12.5 9.5 17 19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="venue-contact-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m8 3.8 2.3 4.3-2 2a13 13 0 0 0 5.6 5.6l2-2 4.3 2.3v2.4a2 2 0 0 1-2.2 2C10 19.8 4.2 14 3.6 6a2 2 0 0 1 2-2.2H8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg className="venue-contact-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L4 20l1-3.8a8.5 8.5 0 1 1 15.5-4.7ZM9.5 7.8l1.3 2.3-.9.9a5.8 5.8 0 0 0 2.8 2.8l.9-.9 2.3 1.3v1a1.1 1.1 0 0 1-1.2 1.1 8.5 8.5 0 0 1-7-7 1.1 1.1 0 0 1 1-1.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VenueContactsDialog({ dialogRef }) {
  return (
    <dialog
      id="venue-contacts-dialog"
      className="venue-contacts-dialog"
      ref={dialogRef}
      aria-label="More Contacts"
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="venue-contacts-panel">
        <button
          type="button"
          className="venue-contacts-close"
          aria-label="Close contacts"
          onClick={() => dialogRef.current.close()}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        <img className="venue-contacts-ornament" src={dividerLg} alt="" width="232" height="45" />
        <ul className="venue-contact-list">
          {CONTACTS.map(contact => (
            <li className="venue-contact-entry" key={contact.id}>
              <div className="venue-contact-details">
                <h3>{contact.name}</h3>
                <p className="venue-card-role">{contact.role}</p>
                <p className="venue-contact-number">{contact.phone}</p>
              </div>
              <div className="venue-contact-links">
                <a className="venue-contact-link" href={`tel:${contact.tel}`} aria-label={`Call ${contact.name}`}>
                  <PhoneIcon />
                  <span>Call</span>
                </a>
                <a
                  className="venue-contact-link venue-contact-link--whatsapp"
                  href={`https://wa.me/${contact.tel.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${contact.name}`}
                >
                  <ChatIcon />
                  <span>WhatsApp</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}

function downloadCalendarInvite() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//Venue//EN',
    'BEGIN:VEVENT',
    'UID:wedding-venue-20290724@invitation',
    'DTSTAMP:20261211T000000Z',
    'DTSTART:20290725T000000Z',
    'DTEND:20290725T050000Z',
    `SUMMARY:Wedding Ceremony - ${VENUE_DETAILS.name}`,
    `LOCATION:${VENUE_DETAILS.name}, ${VENUE_DETAILS.address}`,
    `DESCRIPTION:${VENUE_DETAILS.description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'wedding-venue.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function VenueSection({ isActive = true }) {
  const sectionRef = useRef(null);
  const contactsDialogRef = useRef(null);
  const inViewRef = useRef(false);
  const [copiedId, setCopiedId] = useState(null);
  const [showcaseMode, setShowcaseMode] = useState('photo');
  const [dirFlightKey, setDirFlightKey] = useState(0);
  const [phase, setPhase] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'revealed'
      : 'idle'
  );
  const [flightRun, setFlightRun] = useState(0);
  const copyTimerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(copyTimerRef.current), []);

  useEffect(() => {
    if (!isActive) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      setPhase('revealed');
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          if (!inViewRef.current) {
            inViewRef.current = true;
            setFlightRun(run => run + 1);
            setPhase('flying');
          }
        } else if (!entry.isIntersecting || entry.intersectionRatio < 0.05) {
          if (inViewRef.current) {
            inViewRef.current = false;
            setPhase('idle');
          }
        }
      },
      { threshold: [0.05, 0.35] },
    );

    observer.observe(getInvitationAnchor(section));
    return () => observer.disconnect();
  }, [isActive]);

  const handleFlightComplete = useCallback(() => {
    setPhase('revealed');
  }, []);

  const handleDirectionsFlightComplete = useCallback(() => {
    setShowcaseMode(current => {
      if (current === 'to-map') return 'map';
      if (current === 'to-photo') return 'photo';
      return current;
    });
  }, []);

  function handleDirectionsToggle() {
    if (showcaseMode === 'to-map' || showcaseMode === 'to-photo') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setShowcaseMode(current => (current === 'photo' ? 'map' : 'photo'));
      return;
    }

    setDirFlightKey(key => key + 1);
    setShowcaseMode(current => (current === 'photo' ? 'to-map' : 'to-photo'));
  }

  async function handleCopyPhone(contact) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.phone);
      } else {
        const input = document.createElement('textarea');
        input.value = contact.phone;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopiedId(contact.id);
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard permission denials cleanly
    }
  }

  return (
    <section
      ref={sectionRef}
      className="venue-section"
      aria-labelledby="venue-title"
      data-phase={phase}
    >
      <VenueFlightAnimation
        key={flightRun}
        active={phase === 'flying'}
        onComplete={handleFlightComplete}
      />

      <div className="venue-lanterns-glow venue-lanterns-glow--left" aria-hidden="true" />
      <div className="venue-lanterns-glow venue-lanterns-glow--right" aria-hidden="true" />

      <img className="venue-corner-lanterns venue-corner-lanterns--left" src={lanternsLeft} alt="" width="301" height="255" aria-hidden="true" />
      <img className="venue-corner-lanterns venue-corner-lanterns--right" src={lanternsRight} alt="" width="292" height="256" aria-hidden="true" />

      <div className="venue-container">
        <div className="venue-hero-grid">
          <div className="venue-showcase">
            <div className="venue-showcase-glow" aria-hidden="true" />
            <div className="venue-arch-wrap" data-mode={showcaseMode}>
              <div className="venue-arch-interior">
                <img
                  className={`venue-photo${showcaseMode === 'photo' ? ' is-visible' : ''}`}
                  src={venuePhoto}
                  alt="Red Barn Ranch in Hopland, California illuminated at golden twilight"
                />
                {(showcaseMode === 'map' || showcaseMode === 'to-photo') && (
                  <div className={`venue-map-stage${showcaseMode === 'map' ? ' is-visible' : ''}`}>
                    <iframe
                      className="venue-map-iframe"
                      title="Google Map showing Red Barn Ranch in Hopland, California"
                      src={VENUE_DETAILS.mapEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                    <a
                      className="venue-map-external"
                      href={VENUE_DETAILS.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open in Maps ↗
                    </a>
                  </div>
                )}
                <VenueDirectionsFlight
                  key={dirFlightKey}
                  active={showcaseMode === 'to-map' || showcaseMode === 'to-photo'}
                  reverse={showcaseMode === 'to-photo'}
                  onComplete={handleDirectionsFlightComplete}
                />
              </div>
              <img
                className="venue-frame-overlay"
                src={venueFrame}
                alt=""
                width="597"
                height="413"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="venue-details">
            <div className="venue-eyebrow">
              <img className="venue-eyebrow-art" src={venueBadge} alt="" width="413" height="51" aria-hidden="true" />
              <span>{VENUE_DETAILS.eyebrow}</span>
            </div>

            <h2 className="venue-title" id="venue-title">{VENUE_DETAILS.name}</h2>
            <p className="venue-tagline">{VENUE_DETAILS.tagline}</p>

            <img className="venue-divider-lg" src={dividerLg} alt="" width="232" height="45" aria-hidden="true" />

            <p className="venue-description">{VENUE_DETAILS.description}</p>

            <div className="venue-schedule">
              <div className="venue-schedule-item">
                <span className="venue-schedule-label">
                  <CalendarIcon />
                  <span>{VENUE_DETAILS.dateLabel}</span>
                </span>
                <strong className="venue-schedule-value">{VENUE_DETAILS.dateValue}</strong>
              </div>

              <span className="venue-schedule-sep" aria-hidden="true" />

              <div className="venue-schedule-item">
                <span className="venue-schedule-label">
                  <ClockIcon />
                  <span>{VENUE_DETAILS.timeLabel}</span>
                </span>
                <strong className="venue-schedule-value">{VENUE_DETAILS.timeValue}</strong>
              </div>
            </div>

            <p className="venue-address">
              <PinIcon />
              <span>{VENUE_DETAILS.address}</span>
            </p>

            <div className="venue-actions">
              <button
                type="button"
                className="venue-action-btn"
                data-active={showcaseMode === 'map' || showcaseMode === 'to-map'}
                disabled={showcaseMode === 'to-map' || showcaseMode === 'to-photo'}
                onClick={handleDirectionsToggle}
              >
                {showcaseMode === 'map' || showcaseMode === 'to-map' ? <StopIcon /> : <DirectionsIcon />}
                <span>{showcaseMode === 'map' || showcaseMode === 'to-map' ? 'Stop Directions' : 'Get Directions'}</span>
              </button>
              <button
                type="button"
                className="venue-action-btn"
                onClick={downloadCalendarInvite}
              >
                <CalendarIcon />
                <span>Add to Calendar</span>
              </button>
            </div>
          </div>
        </div>

        <div className="venue-regards-block">
          <div className="venue-regards-heading">
            <img className="venue-divider-sm" src={dividerSm} alt="" width="290" height="24" aria-hidden="true" />
            <div className="venue-regards-row">
              <span className="venue-regards-rule" aria-hidden="true" />
              <span className="venue-regards-label">With Warm Regards</span>
              <span className="venue-regards-rule venue-regards-rule--right" aria-hidden="true" />
            </div>
          </div>

          <div className="venue-contacts">
            {CONTACTS.map(contact => {
              const isCopied = copiedId === contact.id;
              return (
                <article className={`venue-contact-card venue-contact-card--${contact.id}`} key={contact.id}>
                  <svg
                    className="venue-card-bg"
                    viewBox="0 0 264 145"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id={`venue-plaque-grad-${contact.id}`} cx="50%" cy="38%" r="68%">
                        <stop offset="0%" stopColor="#1b3440" stopOpacity="0.96" />
                        <stop offset="62%" stopColor="#10212a" stopOpacity="0.97" />
                        <stop offset="100%" stopColor="#091319" stopOpacity="0.99" />
                      </radialGradient>
                      <radialGradient id={`venue-plaque-sheen-${contact.id}`} cx="50%" cy="18%" r="55%">
                        <stop offset="0%" stopColor="#f3d79b" stopOpacity="0.14" />
                        <stop offset="100%" stopColor="#f3d79b" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <path
                      d="M 18 2 L 241 2 Q 247 2 249 10 Q 251 15 262 18 L 262 127 Q 262 143 246 143 L 23 143 Q 17 143 15 135 Q 13 130 2 127 L 2 18 Q 2 2 18 2 Z"
                      fill={`url(#venue-plaque-grad-${contact.id})`}
                    />
                    <path
                      d="M 18 2 L 241 2 Q 247 2 249 10 Q 251 15 262 18 L 262 127 Q 262 143 246 143 L 23 143 Q 17 143 15 135 Q 13 130 2 127 L 2 18 Q 2 2 18 2 Z"
                      fill={`url(#venue-plaque-sheen-${contact.id})`}
                    />
                    <path
                      d="M 20 7 L 238 7 Q 243 7 245 13 Q 247 18 257 21 L 257 124 Q 257 138 243 138 L 26 138 Q 21 138 19 132 Q 17 127 7 124 L 7 21 Q 7 7 20 7 Z"
                      fill="none"
                      stroke="rgba(221, 191, 135, 0.28)"
                      strokeWidth="0.9"
                    />
                  </svg>
                  <img className="venue-card-frame" src={contact.frame} alt="" aria-hidden="true" />
                  <div className="venue-card-body">
                    <h3>{contact.name}</h3>
                    <p className="venue-card-role">{contact.role}</p>
                    <img className="venue-card-divider" src={dividerSm} alt="" width="290" height="24" aria-hidden="true" />
                    <div className="venue-card-phone-row">
                      <a className="venue-card-phone" href={`tel:${contact.tel}`}>
                        {contact.phone}
                      </a>
                      <button
                        type="button"
                        className="venue-copy-btn"
                        data-copied={isCopied}
                        onClick={() => handleCopyPhone(contact)}
                        aria-label={isCopied ? `Copied ${contact.name}'s phone number` : `Copy ${contact.name}'s phone number`}
                        title={isCopied ? 'Copied!' : 'Copy phone number'}
                      >
                        {isCopied ? <CheckIcon /> : <CopyIcon />}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <button
            type="button"
            className="venue-more-contacts"
            aria-haspopup="dialog"
            aria-controls="venue-contacts-dialog"
            onClick={event => {
              event.currentTarget.focus({ preventScroll: true });
              contactsDialogRef.current.showModal();
            }}
          >
            <PhoneIcon />
            <span>More Contacts</span>
            <svg className="venue-more-contacts-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2.5 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      <VenueContactsDialog dialogRef={contactsDialogRef} />
    </section>
  );
}

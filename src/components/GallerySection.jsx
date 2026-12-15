import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { getInvitationAnchor } from './InvitationLayer';
import frame from '../assets/memories/photo-frame.webp';
import frameFlowers from '../assets/memories/photo-frame-flowers.webp';
import frameLeaves from '../assets/memories/photo-frame-leaves.webp';
import cornerTopLeft from '../assets/gallery/corner-top-left.png';
import cornerTopRight from '../assets/gallery/corner-top-right.png';
import cornerBottomLeft from '../assets/gallery/corner-bottom-left.png';
import cornerBottomRight from '../assets/gallery/corner-bottom-right.png';
import rosetteIcon from '../assets/gallery/rosette-icon.png';
import dividerDiamond from '../assets/gallery/divider-diamond.png';
import petal1 from '../assets/gallery/petal-1.png';
import petal2 from '../assets/gallery/petal-2.png';
import petal3 from '../assets/gallery/petal-3.png';
import chainStart from '../assets/gallery/chain-start.png';
import chainUnitA from '../assets/gallery/chain-unit-a.png';
import chainUnitB from '../assets/gallery/chain-unit-b.png';
import chainUnitAWide from '../assets/gallery/chain-unit-a-wide.png';
import chainUnitBWide from '../assets/gallery/chain-unit-b-wide.png';
import chainEnd from '../assets/gallery/chain-end.png';
import galleryPhoto1 from '../assets/gallery/photos/gallery-1.jpg';
import galleryPhoto2 from '../assets/gallery/photos/gallery-2.jpg';
import galleryPhoto3 from '../assets/gallery/photos/gallery-3.jpg';
import galleryPhoto4 from '../assets/gallery/photos/gallery-4.jpg';
import galleryPhoto5 from '../assets/gallery/photos/gallery-5.jpg';
import galleryPhoto6 from '../assets/gallery/photos/gallery-6.jpg';
import galleryPhoto7 from '../assets/gallery/photos/gallery-7.jpg';
import doveMotion from '../assets/blessings/dove-motion.webp';
import doveStill from '../assets/blessings/dove-still.webp';
import './GallerySection.css';

const galleryMoments = [
  {
    id: 'first-trip',
    title: 'First Trip',
    photo: galleryPhoto1,
    photoAlt: 'Couple embracing while overlooking a golden mountain sunset',
  },
  {
    id: 'the-promise',
    title: 'The Promise',
    photo: galleryPhoto2,
    photoAlt: 'Couple holding hands in warm afternoon sunlight',
  },
  {
    id: 'together',
    title: 'Together',
    photo: galleryPhoto3,
    photoAlt: 'Couple gazing up together at a starry twilight sky',
  },
  {
    id: 'golden-hour',
    title: 'Golden Hour',
    photo: galleryPhoto4,
    photoAlt: 'Couple walking hand in hand down a lantern-lit cobblestone lane',
  },
  {
    id: 'the-engagement',
    title: 'The Engagement',
    photo: galleryPhoto5,
    photoAlt: 'Diamond engagement ring in a deep burgundy velvet box',
  },
  {
    id: 'under-the-lanterns',
    title: 'Under the Lanterns',
    photo: galleryPhoto6,
    photoAlt: 'Couple dancing closely beneath warm garden lanterns',
  },
  {
    id: 'our-today',
    title: 'Our Today',
    photo: galleryPhoto7,
    photoAlt: 'Couple sitting side by side overlooking a pastel sunrise',
  },
];

const floatingPetals = [
  { id: 'p1', src: petal1, className: 'gallery-petal gallery-petal--1' },
  { id: 'p2', src: petal2, className: 'gallery-petal gallery-petal--2' },
  { id: 'p3', src: petal3, className: 'gallery-petal gallery-petal--3' },
  { id: 'p4', src: petal1, className: 'gallery-petal gallery-petal--4' },
  { id: 'p5', src: petal2, className: 'gallery-petal gallery-petal--5' },
  { id: 'p6', src: petal3, className: 'gallery-petal gallery-petal--6' },
];

function GalleryPhotoFrame({ photo, alt }) {
  return (
    <div className="gallery-frame">
      <img className="gallery-photo" src={photo} alt={alt} loading="lazy" />
      <img className="gallery-frame-art" src={frame} alt="" width="1168" height="1830" />
      <img className="gallery-frame-bloom gallery-frame-flowers" src={frameFlowers} alt="" width="1168" height="1830" />
      <img className="gallery-frame-bloom gallery-frame-leaves" src={frameLeaves} alt="" width="1168" height="1830" />
    </div>
  );
}

function GalleryCaption({ title }) {
  return (
    <div className="gallery-caption">
      <h3>{title}</h3>
      <img className="gallery-caption-divider" src={dividerDiamond} alt="" width="198" height="23" />
    </div>
  );
}

const flightStart = 0.10;
const firstFlightPosition = -0.72;
const lastFlightPosition = galleryMoments.length - 1 + 0.70;
const clampProgress = gsap.utils.clamp(0, 1);
const easeOut = gsap.parseEase('power2.out');

function flightProgressAt(position) {
  return flightStart + (1 - flightStart) *
    (position - firstFlightPosition) / (lastFlightPosition - firstFlightPosition);
}

function GalleryVine() {
  return (
    <div className="gallery-vine" aria-hidden="true">
      {galleryMoments.map(({ id }, index) => {
        const isLast = index === galleryMoments.length - 1;
        const segment = index % 2 === 0 ? chainUnitA : chainUnitB;
        const wideSegment = index % 2 === 0 ? chainUnitAWide : chainUnitBWide;

        return (
          <div className="gallery-chain-node" key={id}>
            {index === 0 && (
              <img className="gallery-chain-start" src={chainStart} alt="" width="260" height="132" />
            )}
            {isLast ? (
              <img className="gallery-chain-tail" src={chainEnd} alt="" width="270" height="132" />
            ) : (
              <picture className="gallery-chain-bridge-picture">
                <source media="(min-width: 48.0625rem)" srcSet={wideSegment} />
                <img className="gallery-chain-bridge" src={segment} alt="" width="345" height="132" />
              </picture>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function GallerySection({ isActive }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const birdRef = useRef(null);
  const scrollDistanceRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isComplete, setIsComplete] = useState(false);

  useLayoutEffect(() => {
    if (!isActive) return;

    const section = sectionRef.current;
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const bird = birdRef.current;
    const anchor = getInvitationAnchor(section);
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      section.dataset.flight = 'true';
      viewport.tabIndex = -1;
      const items = Array.from(track.querySelectorAll('.gallery-item'));
      const playhead = { progress: 0 };
      let width;
      let height;
      let stride;
      let cameraSetback;
      let maxShift;
      let vineY;
      let scrollFrame = 0;
      let targetProgress = 0;
      let previousMoment = -1;
      let previousComplete = false;

      function measure() {
        width = viewport.clientWidth;
        height = stage.clientHeight;
        stride = items[0].getBoundingClientRect().width;
        cameraSetback = gsap.utils.clamp(0, width * 0.32, (width - stride * 2.2) * 0.48);
        maxShift = (items.length - 1) * stride - cameraSetback;
        vineY = height * 0.54;
        track.style.setProperty('--gallery-track-gutter', `${Math.max(0, (width - stride) / 2)}px`);
        scrollDistanceRef.current = Math.round(Math.max(height * 2.65, stride * 12));
        section.style.setProperty('--gallery-scroll-distance', `${scrollDistanceRef.current}px`);
      }

      function render() {
        const progress = playhead.progress;
        const intro = easeOut(clampProgress(progress / flightStart));
        const flight = clampProgress((progress - flightStart) / (1 - flightStart));
        const position = gsap.utils.interpolate(firstFlightPosition, lastFlightPosition, flight);
        const birdWorldX = width / 2 + position * stride;
        const phase = position * Math.PI;
        const cameraLead = Math.sin(phase * 0.5) * stride * 0.18;
        const cameraX = gsap.utils.clamp(0, maxShift, position * stride - cameraSetback - cameraLead);
        const wave = Math.min(stride * 0.21, height * 0.09);
        const birdScreenX = gsap.utils.interpolate(width / 2, birdWorldX - cameraX, intro);
        const birdY = gsap.utils.interpolate(height * 0.64, vineY + Math.cos(phase) * wave, intro);

        track.style.transform = `translate3d(${-cameraX}px, 0, 0)`;
        bird.style.transform = `translate3d(${birdScreenX}px, ${birdY}px, 0) rotate(${Math.sin(phase) * -13 * intro}deg)`;
        stage.style.setProperty('--gallery-intro', intro);
        stage.style.setProperty('--gallery-scene', clampProgress((progress - 0.045) / 0.085));
        stage.style.setProperty('--gallery-progress', flight);
        stage.toggleAttribute('data-journey', progress >= flightStart);
        track.style.setProperty('--gallery-vine-reveal', `${birdWorldX + 11}px`);

        items.forEach((item, index) => {
          const photoReveal = easeOut(clampProgress((position - index + 0.12) / 0.56));
          const captionReveal = easeOut(clampProgress((position - index - 0.15) / 0.34));
          item.style.setProperty('--gallery-photo-reveal', photoReveal);
          item.style.setProperty('--gallery-caption-reveal', captionReveal);
        });

        const moment = Math.min(items.length - 1, Math.max(-1, Math.floor(position + 0.12)));
        if (moment !== previousMoment) {
          previousMoment = moment;
          setActiveIndex(moment);
        }
        const complete = progress > 0.985;
        if (complete !== previousComplete) {
          previousComplete = complete;
          setIsComplete(complete);
        }
      }

      const scrub = gsap.quickTo(playhead, 'progress', {
        duration: 0.42,
        ease: 'power2.out',
        onUpdate: render,
      });

      function updateProgress(immediate = false) {
        const offset = -anchor.getBoundingClientRect().top;
        const distance = scrollDistanceRef.current;
        const progress = clampProgress(offset / distance);
        document.documentElement.classList.toggle('gallery-free-scroll', offset >= -1 && offset < distance);

        if (immediate) {
          targetProgress = progress;
          scrub.tween.pause();
          playhead.progress = progress;
          render();
        } else if (progress !== targetProgress) {
          targetProgress = progress;
          scrub(progress, playhead.progress);
        }
      }

      function onScroll() {
        if (scrollFrame) return;
        scrollFrame = requestAnimationFrame(() => {
          scrollFrame = 0;
          updateProgress();
        });
      }

      measure();
      updateProgress(true);
      window.addEventListener('scroll', onScroll, { passive: true });
      const resizeObserver = new ResizeObserver(() => {
        if (viewport.clientWidth === width && stage.clientHeight === height) return;
        measure();
        updateProgress(true);
      });
      resizeObserver.observe(viewport);

      return () => {
        window.removeEventListener('scroll', onScroll);
        resizeObserver.disconnect();
        cancelAnimationFrame(scrollFrame);
        document.documentElement.classList.remove('gallery-free-scroll');
        scrollDistanceRef.current = 0;
        delete section.dataset.flight;
        stage.removeAttribute('data-journey');
        stage.style.removeProperty('--gallery-scene');
        stage.style.removeProperty('--gallery-progress');
        viewport.tabIndex = 0;
        section.style.removeProperty('--gallery-scroll-distance');
        track.style.removeProperty('transform');
        track.style.removeProperty('--gallery-track-gutter');
        bird.style.removeProperty('transform');
        setActiveIndex(-1);
        setIsComplete(false);
      };
    });

    return () => media.revert();
  }, [isActive]);

  function jumpToProgress(progress) {
    const distance = scrollDistanceRef.current;
    if (!distance) return;
    const anchor = getInvitationAnchor(sectionRef.current);
    window.scrollTo({
      top: window.scrollY + anchor.getBoundingClientRect().top + distance * progress,
      behavior: 'smooth',
    });
  }

  return (
    <section
      className="gallery-section"
      ref={sectionRef}
      aria-labelledby="gallery-title"
    >
      <div className="gallery-stage" ref={stageRef}>
        <div className="gallery-corners" aria-hidden="true">
          <img className="gallery-corner gallery-corner--tl" src={cornerTopLeft} alt="" width="234" height="160" />
          <img className="gallery-corner gallery-corner--tr" src={cornerTopRight} alt="" width="227" height="161" />
          <img className="gallery-corner gallery-corner--bl" src={cornerBottomLeft} alt="" width="147" height="166" />
          <img className="gallery-corner gallery-corner--br" src={cornerBottomRight} alt="" width="143" height="174" />
        </div>

        <div className="gallery-petals" aria-hidden="true">
          {floatingPetals.map((petal) => (
            <img key={petal.id} className={petal.className} src={petal.src} alt="" />
          ))}
        </div>

        <header className="gallery-header">
          <img className="gallery-rosette" src={rosetteIcon} alt="" width="29" height="29" />
          <p className="gallery-eyebrow">
            <span className="gallery-eyebrow-line" aria-hidden="true" />
            <span>OUR GALLERY</span>
            <span className="gallery-eyebrow-line" aria-hidden="true" />
          </p>
          <h2 id="gallery-title">Moments with Us</h2>
          <p className="gallery-subtitle">
            A glimpse into our journey, captured in cherished memories.
          </p>
        </header>

        <div className="gallery-viewport" ref={viewportRef} tabIndex={0} role="region" aria-label="Gallery photos">
          <div className="gallery-track" ref={trackRef}>
            <GalleryVine />
            {galleryMoments.map((moment, index) => {
              const photo = <GalleryPhotoFrame photo={moment.photo} alt={moment.photoAlt} />;
              const caption = <GalleryCaption title={moment.title} />;
              const isPhotoTop = index % 2 === 0;

              return (
                <article key={moment.id} className="gallery-item">
                  <div className="gallery-slot gallery-slot--top">{isPhotoTop ? photo : caption}</div>
                  <div className="gallery-slot gallery-slot--bottom">{isPhotoTop ? caption : photo}</div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="gallery-bird" ref={birdRef} aria-hidden="true">
          <picture>
            <source media="(prefers-reduced-motion: no-preference)" srcSet={isActive ? doveMotion : undefined} />
            <img src={doveStill} alt="" width="480" height="512" />
          </picture>
        </div>

        <button type="button" className="gallery-scroll-cue gallery-explore" onClick={() => jumpToProgress(flightProgressAt(0.51))}>
          <span>SCROLL TO EXPLORE</span>
          <span className="gallery-chevrons" aria-hidden="true"><span /><span /></span>
        </button>

        <footer className="gallery-footer">
          <div className="gallery-progress-nav" role="navigation" aria-label="Gallery moments">
            {galleryMoments.map((moment, index) => (
              <button
                key={moment.id}
                type="button"
                className="gallery-progress-dot"
                aria-label={`Jump to ${moment.title}`}
                aria-current={index === activeIndex ? 'step' : undefined}
                onClick={() => jumpToProgress(flightProgressAt(index + 0.51))}
              />
            ))}
          </div>
          <div className="gallery-progress-bar" aria-hidden="true">
            <span className="gallery-progress-fill" />
          </div>
          <p className="gallery-scroll-cue">
            <span>{isComplete ? 'JOURNEY COMPLETE' : 'SCROLL TO EXPLORE'}</span>
            <span className="gallery-chevrons" aria-hidden="true">
              <span />
              <span />
            </span>
          </p>
        </footer>
      </div>
    </section>
  );
}

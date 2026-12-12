import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
import './GallerySection.css';

gsap.registerPlugin(ScrollTrigger);

const galleryMoments = [
  {
    id: 'first-trip',
    title: 'First Trip',
    caption: 'Our very first getaway together, where adventures and memories began.',
    photo: galleryPhoto1,
    photoAlt: 'Couple embracing while overlooking a golden mountain sunset',
  },
  {
    id: 'the-promise',
    title: 'The Promise',
    caption: 'A simple promise to always be there, through every chapter of life.',
    photo: galleryPhoto2,
    photoAlt: 'Couple holding hands in warm afternoon sunlight',
  },
  {
    id: 'together',
    title: 'Together',
    caption: 'Sharing everyday moments, finding happiness in the little things.',
    photo: galleryPhoto3,
    photoAlt: 'Couple gazing up together at a starry twilight sky',
  },
  {
    id: 'golden-hour',
    title: 'Golden Hour',
    caption: 'Laughter echoing down quiet lantern-lit paths as evening softened around us.',
    photo: galleryPhoto4,
    photoAlt: 'Couple walking hand in hand down a lantern-lit cobblestone lane',
  },
  {
    id: 'the-engagement',
    title: 'The Engagement',
    caption: 'The day we said yes to a forever together.',
    photo: galleryPhoto5,
    photoAlt: 'Diamond engagement ring in a deep burgundy velvet box',
  },
  {
    id: 'under-the-lanterns',
    title: 'Under the Lanterns',
    caption: 'Dancing beneath warm glowing lights, celebrating love in every step.',
    photo: galleryPhoto6,
    photoAlt: 'Couple dancing closely beneath warm garden lanterns',
  },
  {
    id: 'our-today',
    title: 'Our Today',
    caption: 'A beautiful journey that continues, hand in hand.',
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

function GalleryCaption({ title, caption }) {
  return (
    <div className="gallery-caption">
      <h3>{title}</h3>
      <img className="gallery-caption-divider" src={dividerDiamond} alt="" width="198" height="23" />
      <p>{caption}</p>
    </div>
  );
}

export default function GallerySection({ isActive }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!isActive || !stage || !('IntersectionObserver' in window)) {
      setIsInView(Boolean(isActive));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 },
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, [isActive]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !stage || !viewport || !track) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      section.style.setProperty('--gallery-scroll-distance', '0px');
      gsap.set(track, { clearProps: 'transform' });
      return undefined;
    }

    let ctx;
    let resizeObserver;
    let rafId = null;

    function computeDistance() {
      const trackWidth = track.scrollWidth;
      const viewportWidth = viewport.clientWidth;
      const maxShift = Math.max(0, trackWidth - viewportWidth);
      const scrollDistance = Math.max(stage.offsetHeight * 2.1, maxShift * 1.65);
      section.style.setProperty('--gallery-scroll-distance', `${Math.round(scrollDistance)}px`);
      return maxShift;
    }

    function syncFreeScroll(isInside) {
      document.documentElement.classList.toggle('gallery-free-scroll', isInside);
    }

    function setupAnimation() {
      if (ctx) ctx.revert();

      computeDistance();

      ctx = gsap.context(() => {
        gsap.set(track, { x: 0 });

        const items = gsap.utils.toArray('.gallery-item', track);
        const petals = gsap.utils.toArray('.gallery-petal', stage);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.15,
            invalidateOnRefresh: true,
            onEnter: () => syncFreeScroll(true),
            onEnterBack: () => syncFreeScroll(true),
            onLeave: () => syncFreeScroll(false),
            onLeaveBack: () => syncFreeScroll(false),
            onUpdate: (self) => {
              const p = self.progress;
              setScrollProgress(p);
              const nextIdx = Math.min(
                galleryMoments.length - 1,
                Math.max(0, Math.round(p * (galleryMoments.length - 1))),
              );
              setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
            },
          },
        });

        tl.to(track, {
          x: () => -Math.max(0, track.scrollWidth - viewport.clientWidth),
          ease: 'none',
          duration: 1,
        }, 0);

        // Subtle cinematic parallax drift on petals while scrolling through the gallery
        petals.forEach((petal, idx) => {
          const dir = idx % 2 === 0 ? -1 : 1;
          tl.to(petal, {
            x: dir * (36 + idx * 12),
            y: (idx % 3 - 1) * 28,
            rotation: dir * (18 + idx * 7),
            ease: 'none',
            duration: 1,
          }, 0);
        });

        // Subtle settle as trailing items glide onto the stage (staying crisp & legible)
        items.forEach((item, index) => {
          if (index <= 3) return;
          const itemRevealStart = Math.max(0, (index - 4) / galleryMoments.length);
          const itemRevealSpan = Math.min(0.22, 1 - itemRevealStart);
          tl.fromTo(
            item.querySelectorAll('.gallery-frame, .gallery-caption'),
            { opacity: 0.82, scale: 0.94 },
            { opacity: 1, scale: 1, ease: 'power2.out', duration: itemRevealSpan },
            itemRevealStart,
          );
        });
      }, section);

      ScrollTrigger.refresh();
    }

    setupAnimation();

    resizeObserver = new ResizeObserver(() => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        computeDistance();
        ScrollTrigger.refresh();
      });
    });

    resizeObserver.observe(viewport);
    resizeObserver.observe(track);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      if (ctx) ctx.revert();
      syncFreeScroll(false);
    };
  }, []);

  function jumpToMoment(index) {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const scrollable = section.offsetHeight - stage.offsetHeight;
    if (scrollable <= 0) return;

    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const ratio = galleryMoments.length > 1 ? index / (galleryMoments.length - 1) : 0;

    window.scrollTo({
      top: sectionTop + scrollable * ratio,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  return (
    <section
      className="gallery-section"
      ref={sectionRef}
      aria-labelledby="gallery-title"
      data-in-view={isInView}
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

        <div className="gallery-viewport" ref={viewportRef}>
          <div className="gallery-track" ref={trackRef}>
            {galleryMoments.map((moment, index) => {
              const isPhotoTop = index % 2 === 0;
              const isFirst = index === 0;
              const isLast = index === galleryMoments.length - 1;
              const segmentSrc = index % 2 === 0 ? chainUnitA : chainUnitB;
              const wideSegmentSrc = index % 2 === 0 ? chainUnitAWide : chainUnitBWide;

              return (
                <article
                  key={moment.id}
                  className={`gallery-item ${isPhotoTop ? 'gallery-item--photo-top' : 'gallery-item--photo-bottom'}`}
                >
                  <div className="gallery-slot gallery-slot--top">
                    {isPhotoTop ? (
                      <GalleryPhotoFrame photo={moment.photo} alt={moment.photoAlt} />
                    ) : (
                      <GalleryCaption title={moment.title} caption={moment.caption} />
                    )}
                  </div>

                  <div className="gallery-chain-node" aria-hidden="true">
                    {isFirst && (
                      <img
                        className="gallery-chain-start"
                        src={chainStart}
                        alt=""
                        width="260"
                        height="132"
                      />
                    )}
                    {!isLast ? (
                      <picture className="gallery-chain-bridge-picture">
                        <source media="(min-width: 48.0625rem)" srcSet={wideSegmentSrc} />
                        <img
                          className="gallery-chain-bridge"
                          src={segmentSrc}
                          alt=""
                          width="345"
                          height="132"
                        />
                      </picture>
                    ) : (
                      <img
                        className="gallery-chain-tail"
                        src={chainEnd}
                        alt=""
                        width="270"
                        height="132"
                      />
                    )}
                  </div>

                  <div className="gallery-slot gallery-slot--bottom">
                    {isPhotoTop ? (
                      <GalleryCaption title={moment.title} caption={moment.caption} />
                    ) : (
                      <GalleryPhotoFrame photo={moment.photo} alt={moment.photoAlt} />
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <footer className="gallery-footer">
          <div className="gallery-progress-nav" role="navigation" aria-label="Gallery moments">
            {galleryMoments.map((moment, index) => (
              <button
                key={moment.id}
                type="button"
                className="gallery-progress-dot"
                aria-label={`Jump to ${moment.title}`}
                aria-current={index === activeIndex ? 'step' : undefined}
                onClick={() => jumpToMoment(index)}
              />
            ))}
          </div>
          <div className="gallery-progress-bar" aria-hidden="true">
            <span
              className="gallery-progress-fill"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>
          <p className="gallery-scroll-cue">
            <span>{scrollProgress > 0.96 ? 'JOURNEY COMPLETE' : 'SCROLL TO EXPLORE'}</span>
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

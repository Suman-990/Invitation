import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { getInvitationAnchor } from './InvitationLayer';
import lanterns from '../assets/memories/lanterns.webp';
import frame from '../assets/memories/photo-frame.webp';
import frameFlowers from '../assets/memories/photo-frame-flowers.webp';
import frameLeaves from '../assets/memories/photo-frame-leaves.webp';
import platform from '../assets/memories/platform.webp';
import firstMeetingPose from '../assets/memories/first-dance.webp';
import friendshipPose from '../assets/memories/friendship-pose.webp';
import firstDatePose from '../assets/memories/first-date-pose.webp';
import proposalPose from '../assets/memories/proposal-pose.webp';
import engagementPose from '../assets/memories/engagement-pose.webp';
import wildflowers from '../assets/memories/wildflowers.webp';
import firstMeetingPhoto from '../assets/memories/memory1.jpeg';
import friendshipPhoto from '../assets/memories/memory2.jpeg';
import firstDatePhoto from '../assets/memories/memory3.jpeg';
import proposalPhoto from '../assets/memories/memory4.jpeg';
import engagementPhoto from '../assets/memories/memory5.jpeg';
import './MemoriesSection.css';

const memories = [
  {
    dateTime: '2021-03-12',
    date: '12 March 2021',
    title: 'The First Meeting',
    story: "A rain-soaked evening, a crowded bookshop, and one shared umbrella. Neither of us remembers what we said, only that we didn't want to leave.",
    photo: firstMeetingPhoto,
    photoAlt: 'A couple sharing an umbrella in the rain',
    pose: firstMeetingPose,
    poseAlt: 'Illustration of the bride and groom under a shared umbrella',
  },
  {
    dateTime: '2021-07-28',
    date: '28 July 2021',
    title: 'An Unlikely Friendship',
    story: "Long walks that turned into longer conversations. Somewhere between the coffee and the laughter, we became each other's favourite person.",
    photo: friendshipPhoto,
    photoAlt: 'Two people talking over coffee by a café window',
    pose: friendshipPose,
    poseAlt: 'Illustration of the couple in the friendship scene',
  },
  {
    dateTime: '2022-02-14',
    date: '14 February 2022',
    title: 'The First Date',
    story: 'A little table by the sea, far too much dessert, and the quiet certainty that this was the beginning of something lasting.',
    photo: firstDatePhoto,
    photoAlt: 'A couple having dinner by the sea at sunset',
    pose: firstDatePose,
    poseAlt: 'Illustration of the couple on their first date',
  },
  {
    dateTime: '2024-01-05',
    date: '05 January 2024',
    title: 'The Proposal',
    story: 'At sunrise, on the same beach where we first spoke about forever. One question, one word, and a lifetime answered.',
    photo: proposalPhoto,
    photoAlt: 'A proposal on the beach',
    pose: proposalPose,
    poseAlt: 'Illustration of the proposal inside a heart',
  },
  {
    dateTime: '2024-04-22',
    date: '22 April 2024',
    title: 'Our Engagement',
    story: 'Surrounded by the families who raised us, we exchanged rings and promises under a canopy of marigolds and fairy lights.',
    photo: engagementPhoto,
    photoAlt: 'An engagement ring held up among warm lights',
    pose: engagementPose,
    poseAlt: 'Illustration of the couple framed by a floral heart',
  },
];

export default function MemoriesSection({ isActive, isInteractionHeld }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const touchStartRef = useRef(null);
  const pendingSwipeRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [scrollAnchor, setScrollAnchor] = useState(null);
  const [canAutoplay, setCanAutoplay] = useState(false);
  const [isPaused, setIsPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [isPageVisible, setIsPageVisible] = useState(() => !document.hidden);
  const [scene, setScene] = useState({ index: 0, previous: null });
  const memory = memories[scene.index];
  const previous = memories[scene.previous];
  const hasNextScene = scene.index < memories.length - 1;
  const isPlaying = isActive && canAutoplay && isPageVisible && !isPaused && !isInteractionHeld;

  useEffect(() => {
    function updatePageVisibility() {
      setIsPageVisible(!document.hidden);
    }

    document.addEventListener('visibilitychange', updatePageVisibility);
    return () => document.removeEventListener('visibilitychange', updatePageVisibility);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const anchor = getInvitationAnchor(section);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let doorProgress;
    setScrollAnchor(anchor);

    function updateScene() {
      const { top } = anchor.getBoundingClientRect();
      if (!reducedMotion.matches) {
        // Let the scroll part the doors, then finish the reveal once the story settles at the top.
        const hasArrived = top <= 1;
        const approach = Math.min(1, Math.max(0, 1 - top / (window.innerHeight * 0.36)));
        const progress = hasArrived ? 1 : 0.55 * approach * approach * (3 - 2 * approach);
        if (progress !== doorProgress) {
          doorProgress = progress;
          stage.toggleAttribute('data-doors-arrived', hasArrived);
          stage.style.setProperty('--memories-door-open', progress);
        }
      }
      const next = Math.min(memories.length - 1, Math.max(0, Math.round(-top / stage.offsetHeight)));
      if (pendingSwipeRef.current?.index === next) {
        pendingSwipeRef.current = null;
      }
      setScene(current => current.index === next ? current : { index: next, previous: current.index });
    }

    function measureStage() {
      const step = `${stage.offsetHeight}px`;
      section.style.setProperty('--memory-step', step);
      anchor.style.setProperty('--memory-step', step);
      updateScene();
    }

    const resizeObserver = new ResizeObserver(measureStage);
    resizeObserver.observe(stage);
    window.addEventListener('scroll', updateScene, { passive: true });
    reducedMotion.addEventListener('change', updateScene);
    measureStage();
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('scroll', updateScene);
      reducedMotion.removeEventListener('change', updateScene);
    };
  }, []);

  useEffect(() => {
    if (!isActive) return;
    if (!('IntersectionObserver' in window)) {
      setIsInView(true);
      return;
    }

    const autoplayThreshold = 0.65 / memories.length;
    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
      setCanAutoplay(entry.intersectionRatio >= autoplayThreshold);
      if (!entry.isIntersecting) {
        setScene(current => current.previous === null ? current : { ...current, previous: null });
      }
    }, { threshold: [0, autoplayThreshold] });

    observer.observe(getInvitationAnchor(sectionRef.current));
    return () => observer.disconnect();
  }, [isActive]);

  function scrollToScene(targetIndex) {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage || !stage.offsetHeight) return;

    const sectionTop = getInvitationAnchor(section).getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: sectionTop + targetIndex * stage.offsetHeight,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  function advanceScene() {
    if (!isPlaying || !hasNextScene) return;
    scrollToScene(scene.index + 1);
  }

  function beginSwipe(x, y, target, source, pointerId = null) {
    if (!isActive || target?.closest?.('button')) {
      touchStartRef.current = null;
      return;
    }

    touchStartRef.current = {
      x,
      y,
      time: Date.now(),
      source,
      pointerId,
    };
  }

  function completeSwipe(x, y, source, pointerId = null) {
    const start = touchStartRef.current;
    if (!isActive || !start) return;
    if (source === 'pointer' && start.source === 'touch') return;
    if (pointerId !== null && start.pointerId !== null && start.pointerId !== pointerId) return;

    touchStartRef.current = null;
    const dx = x - start.x;
    const dy = y - start.y;
    const elapsed = Date.now() - start.time;

    // Only treat intentional horizontal swipes as scene navigation; vertical swipes keep scrolling.
    if (elapsed > 800 || Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy) * 1.25) {
      return;
    }

    const delta = dx < 0 ? 1 : -1;
    const now = Date.now();
    const pending = pendingSwipeRef.current;
    const baseIndex = pending && now - pending.time < 750 ? pending.index : scene.index;
    const nextIndex = Math.max(0, Math.min(memories.length - 1, baseIndex + delta));
    if (nextIndex === baseIndex) return;

    pendingSwipeRef.current = { index: nextIndex, time: now };
    scrollToScene(nextIndex);
  }

  function handleTouchStart(event) {
    if (!event.touches || event.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }

    const touch = event.touches[0];
    beginSwipe(touch.clientX, touch.clientY, event.target, 'touch');
  }

  function handleTouchEnd(event) {
    if (!event.changedTouches || event.changedTouches.length !== 1) {
      touchStartRef.current = null;
      return;
    }

    const touch = event.changedTouches[0];
    completeSwipe(touch.clientX, touch.clientY, 'touch');
  }

  function handlePointerDown(event) {
    if (event.pointerType !== 'touch' || !event.isPrimary) return;
    if (touchStartRef.current?.source === 'touch') return;
    beginSwipe(event.clientX, event.clientY, event.target, 'pointer', event.pointerId);
  }

  function handlePointerUp(event) {
    if (event.pointerType !== 'touch' || !event.isPrimary) return;
    completeSwipe(event.clientX, event.clientY, 'pointer', event.pointerId);
  }

  function clearTouch() {
    touchStartRef.current = null;
  }

  function finishPoseTransition(event) {
    if (event.animationName === 'memories-wheel-in') {
      setScene(current => current === scene ? { ...current, previous: null } : current);
    }
  }

  return (
    <section className="memories-section" ref={sectionRef} aria-labelledby="memories-title" style={{ '--memory-spacer-count': memories.length - 1 }}>
      <div
        className="memories-stage"
        ref={stageRef}
        data-in-view={isActive && isInView}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={clearTouch}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={clearTouch}
      >
        <div className="memories-doors" aria-hidden="true" />
        <h2 id="memories-title">The Story of Us</h2>
        <div className="memories-scene-indicator" data-playing={isPlaying}>
          <ol aria-label="Story scenes">
            {memories.map((item, index) => (
              <li key={item.dateTime} aria-current={index === scene.index ? 'step' : undefined} data-complete={index < scene.index}>
                <span className="memories-scene-label">{item.title}</span>
                {index < memories.length - 1 && (
                  <span className="memories-scene-track" aria-hidden="true">
                    {index === scene.index && <span className="memories-scene-progress" onAnimationEnd={advanceScene} />}
                  </span>
                )}
              </li>
            ))}
          </ol>
          {hasNextScene && (
            <>
              <button
                type="button"
                className="memories-playback"
                aria-label={isPaused ? 'Play story scenes' : 'Pause story scenes'}
                onClick={() => setIsPaused(paused => !paused)}
              >
                <span aria-hidden="true">{isPaused ? '▶' : 'Ⅱ'}</span>
              </button>
              <p className="memories-scroll-hint">Scroll <span aria-hidden="true">↓</span></p>
            </>
          )}
        </div>
        <div key={`lanterns-${scene.index}`} className="memories-decoration" aria-hidden="true">
          <div className="memories-lanterns memories-lanterns-left">
            <img src={lanterns} alt="" width="424" height="725" />
          </div>
          <div className="memories-lanterns memories-lanterns-right">
            <img src={lanterns} alt="" width="424" height="725" />
          </div>
        </div>

        <div className="memories-story" key={memory.dateTime}>
          <div className="memories-story-heading">
            <time dateTime={memory.dateTime}>{memory.date}</time>
            <h3>{memory.title}</h3>
          </div>

          <div className="memories-frame">
            <img className="memories-photo" src={memory.photo} alt={memory.photoAlt} />
            <img className="memories-frame-art" src={frame} alt="" width="1168" height="1830" />
            <img className="memories-frame-bloom memories-frame-flowers" src={frameFlowers} alt="" width="1168" height="1830" />
            <img className="memories-frame-bloom memories-frame-leaves" src={frameLeaves} alt="" width="1168" height="1830" />
          </div>

          <p className="memories-story-copy">{memory.story}</p>
        </div>

        <div className="memories-decoration" aria-hidden="true">
          <img className="memories-flowers memories-flowers-left" src={wildflowers} alt="" width="736" height="479" />
          <img className="memories-flowers memories-flowers-right" src={wildflowers} alt="" width="736" height="479" />
        </div>

        <div className="memories-platform" data-direction={previous && scene.index < scene.previous ? 'backward' : 'forward'}>
          <div className="memories-pose-stage">
            {previous && (
              <img className="memories-pose memories-pose-out" src={previous.pose} alt="" key={previous.dateTime} />
            )}
            <img
              className={`memories-pose ${previous ? 'memories-pose-in' : ''}`}
              src={memory.pose}
              alt={memory.poseAlt}
              onAnimationEnd={finishPoseTransition}
              key={memory.dateTime}
            />
          </div>
          <img className="memories-platform-art" src={platform} alt="" width="726" height="77" />
        </div>
      </div>

      {scrollAnchor && createPortal(
        <div className="memories-scroll-track" aria-hidden="true">
          {memories.map(memory => <div className="memories-scroll-stop" key={memory.dateTime} />)}
        </div>,
        scrollAnchor,
      )}
    </section>
  );
}

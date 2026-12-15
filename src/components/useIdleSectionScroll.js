import { useEffect, useRef, useState } from 'react';

const idleDelay = 20_000;
const activityEvents = ['pointermove', 'wheel', 'click', 'keydown', 'input', 'focusin', 'focusout'];

export default function useIdleSectionScroll(layersRef, enabled) {
  const [isInteractionHeld, setIsInteractionHeld] = useState(false);
  const contactsRef = useRef({ pointers: new Set(), touches: 0 });

  useEffect(() => {
    const anchors = Array.from(layersRef.current.querySelectorAll('.invitation-layer-anchor'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const controller = new AbortController();
    const options = { capture: true, passive: true, signal: controller.signal };
    const contacts = contactsRef.current;
    let timer;
    let isAdvancing = false;
    let isFocused = document.hasFocus();

    function isHeld() {
      return contacts.touches > 0 || contacts.pointers.size > 0;
    }

    function restartTimer() {
      window.clearTimeout(timer);
      if (enabled && !isHeld() && isFocused && !document.hidden) {
        timer = window.setTimeout(advance, idleDelay);
      }
    }

    function advance() {
      if (isHeld() || !isFocused || document.hidden) return;

      const isEditing = document.activeElement?.matches('input, textarea, select, [contenteditable="true"]');
      const hasDialog = document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]');
      if (!isEditing && !hasDialog) {
        // Section anchors mark the actual start of each section, including overlapping panels.
        const next = anchors.find(anchor => anchor.getBoundingClientRect().top > 1);
        if (!next) return;

        isAdvancing = !reducedMotion.matches;
        next.scrollIntoView({ block: 'start', behavior: isAdvancing ? 'smooth' : 'instant' });
      }

      restartTimer();
    }

    function updateHold() {
      const held = isHeld();
      if (enabled) setIsInteractionHeld(held);
      if (held && isAdvancing) {
        isAdvancing = false;
        window.scrollTo({ top: window.scrollY, behavior: 'instant' });
      }
      restartTimer();
    }

    function pointerDown(event) {
      contacts.pointers.add(event.pointerId);
      updateHold();
    }

    function pointerRelease(event) {
      contacts.pointers.delete(event.pointerId);
      updateHold();
    }

    function updateTouches(event) {
      // A touch can remain down after the pointer is cancelled by native scrolling.
      contacts.touches = event.touches.length;
      updateHold();
    }

    function updateVisibility() {
      isFocused = document.hasFocus();
      if (!isFocused || document.hidden) {
        contacts.pointers.clear();
        contacts.touches = 0;
      }
      updateHold();
    }

    function finishAdvance() {
      if (!isAdvancing) return;
      isAdvancing = false;
      restartTimer();
    }

    for (const event of activityEvents) {
      window.addEventListener(event, restartTimer, options);
    }
    window.addEventListener('pointerdown', pointerDown, options);
    window.addEventListener('pointerup', pointerRelease, options);
    window.addEventListener('pointercancel', pointerRelease, options);
    for (const event of ['touchstart', 'touchend', 'touchcancel']) {
      window.addEventListener(event, updateTouches, options);
    }
    window.addEventListener('blur', updateVisibility, { signal: controller.signal });
    window.addEventListener('focus', updateVisibility, { signal: controller.signal });
    document.addEventListener('visibilitychange', updateVisibility, options);
    document.addEventListener('scrollend', finishAdvance, { signal: controller.signal });
    updateHold();

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [enabled, layersRef]);

  return isInteractionHeld;
}

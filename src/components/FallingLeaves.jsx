import React, { useEffect, useRef } from 'react';
import './FallingLeaves.css';

const BLOW_ANIMATIONS = ['blow-soft-left', 'blow-medium-left', 'blow-soft-right', 'blow-medium-right'];
const SWAY_ANIMATIONS = ['sway-0', 'sway-1', 'sway-2', 'sway-3', 'sway-4', 'sway-5', 'sway-6', 'sway-7', 'sway-8'];
const PETAL_VARIANTS = ['sakura', 'sakura sakura-peach', 'sakura sakura-cream'];

function randomArrayElem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function FallingLeaves({ active = true, newOn = 350 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const container = containerRef.current;
    if (!container) return;

    let isRunning = true;
    let timerId = null;

    const createPetal = () => {
      if (!isRunning || !container) return;

      const blowAnimation = randomArrayElem(BLOW_ANIMATIONS);
      const swayAnimation = randomArrayElem(SWAY_ANIMATIONS);
      const windowH = window.innerHeight || 800;
      const windowW = window.innerWidth || 1200;

      const fallTime = Math.max(6, ((windowH * 0.007) + Math.round(Math.random() * 6)));
      const blowTime = Math.max(10, ((fallTime > 25 ? fallTime : 25) - 15) + randomInt(0, 15));
      const swayTime = randomInt(2, 4);

      const animationString = `fall ${fallTime}s linear 0s 1, ${blowAnimation} ${blowTime}s linear 0s infinite, ${swayAnimation} ${swayTime}s linear 0s infinite`;

      const height = randomInt(10, 16);
      const width = height - Math.floor(randomInt(0, 8) / 3);
      const borderRadius = `${randomInt(14, 22)}px ${randomInt(1, Math.max(1, Math.floor(width / 3)))}px`;
      const leftPos = Math.random() * (windowW + 100) - 50;

      const petal = document.createElement('div');
      petal.className = randomArrayElem(PETAL_VARIANTS);
      petal.style.animation = animationString;
      petal.style.borderRadius = borderRadius;
      petal.style.height = `${height}px`;
      petal.style.width = `${width}px`;
      petal.style.left = `${leftPos}px`;
      petal.style.marginTop = `${-(Math.floor(Math.random() * 20) + 15)}px`;

      const removeHandler = () => {
        petal.removeEventListener('animationend', removeHandler);
        if (petal.parentNode === container) {
          container.removeChild(petal);
        }
      };

      petal.addEventListener('animationend', removeHandler);
      container.appendChild(petal);
    };

    // Initial batch so the screen isn't empty on load
    for (let i = 0; i < 8; i++) {
      setTimeout(createPetal, i * 180);
    }

    timerId = setInterval(createPetal, newOn);

    return () => {
      isRunning = false;
      if (timerId) clearInterval(timerId);
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [active, newOn]);

  return <div ref={containerRef} className="sakura-container" aria-hidden="true" />;
}

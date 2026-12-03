import { useEffect } from 'react';
import { useReducedMotion } from 'motion/react';

function isNestedScrollContainer(target: EventTarget | null, deltaY: number): boolean {
  let node = target instanceof HTMLElement ? target : null;

  while (node && node !== document.documentElement && node !== document.body) {
    if (
      node.tagName === 'TEXTAREA' ||
      node.tagName === 'SELECT' ||
      node.hasAttribute('data-native-scroll')
    ) {
      if (node.scrollHeight > node.clientHeight + 1) {
        return true;
      }
    }

    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    const isScrollable =
      (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') &&
      node.scrollHeight > node.clientHeight + 2;

    if (isScrollable) {
      const canScrollDown = deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1;
      const canScrollUp = deltaY < 0 && node.scrollTop > 1;
      if (canScrollDown || canScrollUp || node.closest('[role="dialog"]')) {
        return true;
      }
    }

    node = node.parentElement;
  }

  return false;
}

/**
 * Uninterrupted inertial desktop wheel scrolling that preserves native nested
 * dialogs/controls, keyboard scrolling, scrollbar drags, and reduced motion.
 */
export function SmoothScrollController({ screenKey }: { screenKey: string }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let lastWrittenY = window.scrollY;
    let rafId: number | null = null;
    let lastTimestamp = 0;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clamp = (val: number, min: number, max: number) =>
      Math.min(Math.max(val, min), max);

    const stopAnimation = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTimestamp = 0;
    };

    const tick = (timestamp: number) => {
      if (!lastTimestamp) lastTimestamp = timestamp;
      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
      lastTimestamp = timestamp;

      const maxScroll = getMaxScroll();
      targetY = clamp(targetY, 0, maxScroll);

      const diff = targetY - currentY;
      if (Math.abs(diff) <= 0.6) {
        window.scrollTo({ top: targetY, behavior: 'instant' });
        lastWrittenY = window.scrollY;
        currentY = targetY;
        stopAnimation();
        return;
      }

      const easing = 1 - Math.exp(-16 * dt);
      currentY += diff * easing;

      window.scrollTo({ top: currentY, behavior: 'instant' });
      lastWrittenY = window.scrollY;

      rafId = window.requestAnimationFrame(tick);
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (isNestedScrollContainer(event.target, event.deltaY)) return;

      let deltaPx = event.deltaY;
      if (event.deltaMode === 1) {
        deltaPx *= 48;
      } else if (event.deltaMode === 2) {
        deltaPx *= window.innerHeight * 0.9;
      } else {
        // Responsive fast stride for notched mouse wheels, calibrated glide for trackpads
        const multiplier = Math.abs(deltaPx) >= 40 ? 2.1 : 1.55;
        deltaPx *= multiplier;
      }

      if (Math.abs(deltaPx) < 0.1) return;

      event.preventDefault();

      if (rafId === null) {
        currentY = window.scrollY;
        targetY = window.scrollY;
        lastWrittenY = window.scrollY;
      }

      targetY = clamp(targetY + deltaPx, 0, getMaxScroll());

      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Only stop & resync when scroll position genuinely changes outside our own RAF writes
    const handleNativeScroll = () => {
      if (rafId !== null && Math.abs(window.scrollY - lastWrittenY) <= 4) {
        return;
      }
      if (rafId !== null) {
        stopAnimation();
      }
      currentY = window.scrollY;
      targetY = window.scrollY;
      lastWrittenY = window.scrollY;
    };

    // Yield immediately to keyboard navigation or scrollbar clicks
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'PageDown' ||
        event.key === 'PageUp' ||
        event.key === 'Home' ||
        event.key === 'End' ||
        event.key === ' '
      ) {
        if (rafId !== null) {
          stopAnimation();
          currentY = window.scrollY;
          targetY = window.scrollY;
          lastWrittenY = window.scrollY;
        }
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.clientX >= document.documentElement.clientWidth - 2) {
        stopAnimation();
        currentY = window.scrollY;
        targetY = window.scrollY;
        lastWrittenY = window.scrollY;
      }
    };

    const handleResize = () => {
      const maxScroll = getMaxScroll();
      currentY = clamp(window.scrollY, 0, maxScroll);
      targetY = clamp(targetY, 0, maxScroll);
      lastWrittenY = window.scrollY;
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleNativeScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      stopAnimation();
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleNativeScroll);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReducedMotion, screenKey]);

  return null;
}

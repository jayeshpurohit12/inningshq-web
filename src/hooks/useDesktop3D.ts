import { useEffect, useState, type RefObject } from 'react';

const DESKTOP_MOTION_QUERY =
  '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

/**
 * Returns true only on desktop pointer devices that allow motion.
 * Mobile, tablet, and reduced-motion users skip all 3D scroll listeners.
 */
export function useIsDesktopMotion(): boolean {
  const [enabled, setEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(DESKTOP_MOTION_QUERY).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia(DESKTOP_MOTION_QUERY);
    const onChange = (e: MediaQueryListEvent) => setEnabled(e.matches);
    setEnabled(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return enabled;
}

/**
 * Smooth GPU-only scroll progress bar (scaleX on a fixed top hairline).
 * Writes directly to DOM style via rAF — zero React re-renders.
 */
export function useScrollProgressBar(
  barRef: RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  useEffect(() => {
    const el = barRef.current;
    if (!el || !enabled) {
      if (el) el.style.transform = 'scaleX(0)';
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [barRef, enabled]);
}

/**
 * Damped 3D mouse-tilt effect writing CSS custom properties directly on target ref.
 * Strictly desktop-only (pointer: fine) with zero React state churn.
 */
export function useTilt3D(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean,
  maxDeg = 7,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      el.style.setProperty('--tilt-x', `${curX.toFixed(2)}deg`);
      el.style.setProperty('--tilt-y', `${curY.toFixed(2)}deg`);
      if (Math.abs(targetX - curX) > 0.04 || Math.abs(targetY - curY) > 0.04) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const start = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetY = nx * maxDeg * 2;
      targetX = -ny * maxDeg * 2;
      start();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      start();
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.style.removeProperty('--tilt-x');
      el.style.removeProperty('--tilt-y');
    };
  }, [ref, enabled, maxDeg]);
}

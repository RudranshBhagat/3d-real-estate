import gsap from 'gsap';

/**
 * The floor grows straight towards the viewer: 0.7s, small overshoot, nothing
 * else in the picture changes. Reversible at any point.
 */
export function buildExtractionTimeline({ layer, closed, open, reducedMotion, ...callbacks }) {
  const tl = gsap.timeline({ paused: true, ...callbacks });
  if (reducedMotion) {
    gsap.set(layer, open);
    return tl.fromTo(layer, { opacity: 0 }, { opacity: 1, duration: 0.25 });
  }
  return tl
    .fromTo(layer, closed, { ...open, duration: 0.7, ease: 'back.out(1.2)' })
    .fromTo(layer, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: 'none' }, 0);
}

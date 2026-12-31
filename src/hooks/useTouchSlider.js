import { useEffect } from 'react';

/** The thumb is 24px wide (Bedroom.css); a finger may land this far from its middle. */
const THUMB_RADIUS = 12;
const GRAB_RADIUS = 22;

/**
 * Lets a finger move a range input from the very first pixel. Browsers hold back
 * the start of a drag, to tell it from a scroll, and then catch up in one jump.
 * A finger on the thumb takes it along from where it is; anywhere else on the
 * track the thumb comes to the finger. Mouse and keyboard stay the browser's own.
 */
export function useTouchSlider(ref, onChange) {
  useEffect(() => {
    const slider = ref.current;
    let finger = null;
    let offset = 0;

    const track = () => {
      const { left, width } = slider.getBoundingClientRect();
      return { start: left + THUMB_RADIUS, length: width - 2 * THUMB_RADIUS };
    };
    const move = (x) => {
      const { start, length } = track();
      const [min, max, step] = [slider.min, slider.max, slider.step].map(Number);
      const share = Math.min(1, Math.max(0, (x - offset - start) / length));
      onChange(min + Math.round((share * (max - min)) / step) * step);
    };
    const find = (event) => [...event.changedTouches].find((touch) => touch.identifier === finger);

    const onStart = (event) => {
      // Also tells the browser not to hold anything back.
      event.preventDefault();
      if (finger !== null) return;
      const touch = event.changedTouches[0];
      finger = touch.identifier;
      slider.focus({ preventScroll: true });
      const { start, length } = track();
      const thumb = start + ((slider.valueAsNumber - slider.min) / (slider.max - slider.min)) * length;
      offset = touch.clientX - thumb;
      if (Math.abs(offset) > GRAB_RADIUS) {
        offset = 0;
        move(touch.clientX);
      }
    };
    const onMove = (event) => {
      const touch = find(event);
      if (touch) move(touch.clientX);
    };
    const onEnd = (event) => {
      if (find(event)) finger = null;
    };

    slider.addEventListener('touchstart', onStart, { passive: false });
    slider.addEventListener('touchmove', onMove, { passive: true });
    slider.addEventListener('touchend', onEnd);
    slider.addEventListener('touchcancel', onEnd);
    return () => {
      slider.removeEventListener('touchstart', onStart);
      slider.removeEventListener('touchmove', onMove);
      slider.removeEventListener('touchend', onEnd);
      slider.removeEventListener('touchcancel', onEnd);
    };
  }, [ref, onChange]);
}

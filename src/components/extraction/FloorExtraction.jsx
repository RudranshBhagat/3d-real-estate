import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { getFloor } from '../../data/floors.js';
import { SLAB_ARTWORK } from '../../data/slabArtwork.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { extractionTransforms } from './geometry.js';
import { buildExtractionTimeline } from './extractionTimeline.js';
import './FloorExtraction.css';

gsap.registerPlugin(useGSAP);

/**
 * The transparent layer that comes out of the tower: slab.png on its full
 * canvas. Mounted only while a floor is out.
 */
export default function FloorExtraction({ floor, returning, onExtracted, onReturned, children }) {
  const layerRef = useRef(null);
  const timelineRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(() => {
    const layer = layerRef.current;
    const canvas = layer.parentElement;
    // Set in tokens.css and changed for wide screens in global.css.
    const setting = (name) => parseFloat(getComputedStyle(canvas).getPropertyValue(name));

    const build = () =>
      buildExtractionTimeline({
        layer,
        ...extractionTransforms({
          floor,
          bounds: SLAB_ARTWORK.bounds,
          artworkFloor: getFloor(SLAB_ARTWORK.floor),
          canvasWidth: canvas.offsetWidth,
          visibleWidth: canvas.parentElement.offsetWidth,
          openWidth: setting('--flat-width'),
          openBottom: setting('--flat-bottom'),
        }),
        reducedMotion,
        onComplete: onExtracted,
        onReverseComplete: onReturned,
      });

    timelineRef.current = build().play();

    // Re-register to the tower if the screen changes while the floor is out.
    const onResize = () => {
      const old = timelineRef.current;
      const time = old.time();
      const reversed = old.reversed();
      old.revert();
      const tl = build().time(time, true);
      timelineRef.current = reversed ? tl.reverse() : tl.play();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  });

  useEffect(() => {
    if (!returning) return;
    const timeline = timelineRef.current;
    // Back before the first frame: a timeline still at 0 never reports the end
    // of its reverse, so there is nothing to wait for.
    if (timeline.time() === 0) onReturned();
    else timeline.reverse();
  }, [returning]);

  return (
    <div className="slab" ref={layerRef}>
      <img src={SLAB_ARTWORK.src} alt={`The furnished flat on floor ${floor.number}, open`} draggable="false" />
      {children}
    </div>
  );
}

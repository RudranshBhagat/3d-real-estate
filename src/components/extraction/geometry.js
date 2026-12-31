import { TOWER } from '../../data/tower.js';

/** Share of the visible picture width that the open flat fills (guide, page 5). */
const OPEN_WIDTH = 0.92;

const CENTER_X = (TOWER.slabLeft + TOWER.slabRight) / 2;

/** Transform (origin 0 0) of the full-canvas layer that puts `bounds` onto `rect`. */
function place(bounds, rect, s) {
  const scaleX = rect.width / (bounds.right - bounds.left);
  const scaleY = rect.height / (bounds.bottom - bounds.top);
  return {
    x: (rect.left - bounds.left * scaleX) * s,
    y: (rect.top - bounds.top * scaleY) * s,
    scaleX,
    scaleY,
  };
}

/**
 * Start and end transforms, worked out in tower canvas pixels.
 * `closed` puts the flat exactly on its floor; `open` is its full size.
 */
export function extractionTransforms({ floor, bounds, artworkFloor, canvasWidth, visibleWidth }) {
  const s = canvasWidth / TOWER.width;
  const width = bounds.right - bounds.left;
  const height = bounds.bottom - bounds.top;
  const k = (OPEN_WIDTH * Math.min(visibleWidth, canvasWidth)) / s / width;

  const closed = {
    left: TOWER.slabLeft,
    top: floor.top,
    width: TOWER.slabRight - TOWER.slabLeft,
    height: floor.bottom - floor.top + 1,
  };
  const open = {
    left: CENTER_X - (width * k) / 2,
    top: floor.top + (bounds.top - artworkFloor.top) * k,
    width: width * k,
    height: height * k,
  };
  return { closed: place(bounds, closed, s), open: place(bounds, open, s) };
}

import slabSrc from '../../assets/slab.png';
import { loadImage } from './loadImage.js';

/**
 * The furnished flat: cut out of assets/open.png on the full, uncropped
 * 941x1672 canvas, so it shares the tower's coordinate system.
 */
export const SLAB_ARTWORK = {
  src: slabSrc,
  // The floor it was drawn sliding out of. On other floors the same cut-out
  // moves up or down by the calibrated distance between the two floors.
  floor: 18,
  // The visible flat, in canvas pixels (right and bottom are exclusive).
  bounds: { left: 7, top: 470, right: 934, bottom: 731 },
};

export const loadSlabArtwork = () => loadImage(slabSrc);

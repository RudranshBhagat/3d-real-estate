import lowSrc from '../../assets/web/view3.webp';
import highSrc from '../../assets/web/view19.webp';
import { loadImage } from './loadImage.js';

/** The first floor that looks out over the city instead of the street. */
const FIRST_HIGH_FLOOR = 11;

/** Web copies (see assets/README.md), framed like the tower, railing in the same place. */
export const VIEWS = { low: lowSrc, high: highSrc };

export const viewFor = (floorNumber) => (floorNumber < FIRST_HIGH_FLOOR ? 'low' : 'high');

export const loadView = (floorNumber) => loadImage(VIEWS[viewFor(floorNumber)]);

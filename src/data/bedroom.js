import { loadImage } from './loadImage.js';

/**
 * The bedroom needs two pictures of the same room, 9:16, in assets/web/:
 *   bedroom-morning.webp  7 in the morning
 *   bedroom-evening.webp  6 in the evening
 * and can have the sunlight clip between them:
 *   assets/sun.mp4
 * They are looked up instead of imported, so the site still builds without
 * them. Until both pictures exist the bedroom stays closed: no way in is shown.
 *
 * TODO before launch: the current bedroom-evening is a PLACEHOLDER, not approved.
 * Its sun is on the left and some objects differ from the morning picture. To
 * replace it, follow assets/README.md; no code changes needed.
 */
const pictures = import.meta.glob('../../assets/web/bedroom-{morning,evening}.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});
const clips = import.meta.glob('../../assets/sun.mp4', {
  eager: true,
  query: '?url',
  import: 'default',
});

const find = (files, name) =>
  Object.entries(files).find(([path]) => path.includes(`/${name}.`))?.[1];

const morning = find(pictures, 'bedroom-morning');
const evening = find(pictures, 'bedroom-evening');

export const BEDROOM = morning && evening ? { morning, evening, clip: find(clips, 'sun') } : null;

/** The bedroom inside slab.png, in canvas pixels (see SLAB_ARTWORK.bounds). */
export const BEDROOM_IN_FLAT = { left: 630, top: 480, right: 918, bottom: 710 };

export const loadBedroom = () =>
  Promise.all([loadImage(BEDROOM.morning), loadImage(BEDROOM.evening)]);

/** The slider runs from 7:00 AM to 6:00 PM, in minutes after midnight. */
export const DAY = { start: 7 * 60, end: 18 * 60, step: 5 };

export const dayProgress = (minutes) => (minutes - DAY.start) / (DAY.end - DAY.start);

export function formatTime(minutes) {
  const hours = Math.floor(minutes / 60);
  const rest = String(minutes % 60).padStart(2, '0');
  return `${hours > 12 ? hours - 12 : hours}:${rest} ${hours >= 12 ? 'PM' : 'AM'}`;
}

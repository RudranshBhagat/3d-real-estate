import towerSrc from '../../assets/tower.jpg';

/**
 * assets/tower.jpg is the web copy (900x1600) of the untouched assets/tower.png.
 * Every coordinate in src/data is in pixels of the original 941x1672 canvas and
 * is applied as a percentage, so it holds for either file.
 */
export const TOWER = {
  src: towerSrc,
  width: 941,
  height: 1672,
  // Outer ends of the projecting balcony slabs, between the stone piers.
  slabLeft: 264,
  slabRight: 677,
};

export const pctX = (px) => `${(px / TOWER.width) * 100}%`;
export const pctY = (px) => `${(px / TOWER.height) * 100}%`;

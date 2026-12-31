/**
 * Floor calibration, measured from the pixels of assets/tower.png.
 * Spacing is uneven (57px low down, about 60px higher up), so never derive it.
 *
 * [floor, glassTop, slabBottom]
 *   glassTop    first row below the soffit of the balcony above
 *   slabBottom  last row of this floor's own balcony slab
 */
const CALIBRATION = [
  [22, 190, 266],
  [21, 282, 329],
  [20, 344, 390],
  [19, 404, 450],
  [18, 463, 509],
  [17, 522, 568],
  [16, 580, 626],
  [15, 638, 685],
  [14, 696, 742],
  [13, 753, 799],
  [12, 809, 856],
  [11, 866, 914],
  [10, 923, 971],
  [9, 980, 1028],
  [8, 1036, 1085],
  [7, 1093, 1143],
  [6, 1150, 1200],
  [5, 1207, 1258],
  [4, 1264, 1315],
  [3, 1320, 1373],
  // Floor 2 stands on the podium cornice, so it has no slab of its own.
  [2, 1377, 1418],
  [1, 1433, 1532],
];

const LABELS = { 22: 'Penthouse', 1: 'Lobby' };

/** Top to bottom, as they appear on the tower. */
export const FLOORS = CALIBRATION.map(([number, top, bottom]) => ({
  number,
  top,
  bottom,
  center: (top + bottom) / 2,
  label: LABELS[number] ?? 'Residences',
  extractable: number !== 1,
}));

export const FLOOR_COUNT = FLOORS.length;

export const getFloor = (number) => FLOORS[FLOOR_COUNT - number];

export const clampFloor = (number) => Math.min(FLOOR_COUNT, Math.max(1, number));

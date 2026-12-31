import { clampFloor, getFloor } from '../data/floors.js';

/**
 * tower -> extracting -> extracted -> returning -> tower
 * Later scenes (balcony, bedroom) continue from "extracted".
 */
export const PHASE = {
  TOWER: 'tower',
  EXTRACTING: 'extracting',
  EXTRACTED: 'extracted',
  RETURNING: 'returning',
};

export const initialState = { phase: PHASE.TOWER, floor: 19 };

export function experienceReducer(state, action) {
  const { phase, floor } = state;
  switch (action.type) {
    case 'selectFloor': {
      const next = clampFloor(action.floor);
      return phase === PHASE.TOWER && next !== floor ? { ...state, floor: next } : state;
    }
    case 'extract':
      // Ignored if another floor was chosen while the artwork was still loading.
      return phase === PHASE.TOWER && action.floor === floor && getFloor(floor).extractable
        ? { ...state, phase: PHASE.EXTRACTING }
        : state;
    case 'extracted':
      return phase === PHASE.EXTRACTING ? { ...state, phase: PHASE.EXTRACTED } : state;
    case 'return':
      return phase === PHASE.EXTRACTING || phase === PHASE.EXTRACTED
        ? { ...state, phase: PHASE.RETURNING }
        : state;
    case 'returned':
      return phase === PHASE.RETURNING ? { ...state, phase: PHASE.TOWER } : state;
    default:
      return state;
  }
}

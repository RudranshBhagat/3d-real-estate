import { clampFloor, getFloor } from '../data/floors.js';

/**
 * tower -> view -> tower
 * tower -> extracting -> extracted -> returning -> tower
 *                        extracted -> bedroom -> extracted
 */
export const PHASE = {
  TOWER: 'tower',
  VIEW: 'view',
  EXTRACTING: 'extracting',
  EXTRACTED: 'extracted',
  BEDROOM: 'bedroom',
  RETURNING: 'returning',
};

/**
 * viewFloor  the floor whose view is on screen; trails `floor` while the
 *            slider is still moving
 * settling   a new object for every slider move, null once nothing is pending;
 *            the view opens when it has stayed the same for a moment
 */
export const initialState = { phase: PHASE.TOWER, floor: 19, viewFloor: 19, settling: null };

const canChooseFloor = (phase) => phase === PHASE.TOWER || phase === PHASE.VIEW;

const BACK = {
  [PHASE.VIEW]: PHASE.TOWER,
  [PHASE.EXTRACTING]: PHASE.RETURNING,
  [PHASE.EXTRACTED]: PHASE.RETURNING,
  [PHASE.BEDROOM]: PHASE.EXTRACTED,
};

export function experienceReducer(state, action) {
  const { phase, floor } = state;
  switch (action.type) {
    // A tap on the tower: only chooses, so that a second tap can open the flat.
    case 'selectFloor': {
      const next = clampFloor(action.floor);
      return phase === PHASE.TOWER && (next !== floor || state.settling)
        ? { ...state, floor: next, settling: null }
        : state;
    }
    // The floor slider: also leads to the view, once it stops.
    case 'moveFloor': {
      const next = clampFloor(action.floor);
      return canChooseFloor(phase) && next !== floor
        ? { ...state, floor: next, settling: {} }
        : state;
    }
    case 'showView':
      return canChooseFloor(phase) && state.settling
        ? { ...state, phase: PHASE.VIEW, viewFloor: floor, settling: null }
        : state;
    case 'extract':
      // Ignored if another floor was chosen while the artwork was still loading.
      return phase === PHASE.TOWER && action.floor === floor && getFloor(floor).extractable
        ? { ...state, phase: PHASE.EXTRACTING, settling: null }
        : state;
    case 'extracted':
      return phase === PHASE.EXTRACTING ? { ...state, phase: PHASE.EXTRACTED } : state;
    case 'enterBedroom':
      return phase === PHASE.EXTRACTED ? { ...state, phase: PHASE.BEDROOM } : state;
    case 'return':
      return BACK[phase] ? { ...state, phase: BACK[phase], settling: null } : state;
    case 'returned':
      return phase === PHASE.RETURNING ? { ...state, phase: PHASE.TOWER } : state;
    default:
      return state;
  }
}

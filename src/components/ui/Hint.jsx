import { PHASE } from '../../state/experienceReducer.js';
import { TOWER } from '../../data/tower.js';
import './Hint.css';

/** Flats on floors that start below this line (canvas pixels) reach the hint. */
const HINT_LINE = 1250;

const FLAT_IS_OUT = [PHASE.EXTRACTING, PHASE.EXTRACTED, PHASE.RETURNING];

function hintFor({ floor, viewFloor, phase, hasBedroom }) {
  switch (phase) {
    case PHASE.TOWER:
      return floor.extractable ? 'Move the floor, or tap the flat' : 'This is the lobby. Move up a floor';
    case PHASE.VIEW:
      return `View from floor ${viewFloor}`;
    case PHASE.BEDROOM:
      return 'Move the time to follow the sun';
    default:
      return hasBedroom ? 'Tap the bedroom' : 'Tap Back to choose another floor';
  }
}

/** Shown in place of the hint while something loads, or when it could not. */
function noticeText({ what, failed }) {
  if (!failed) return what === 'view' ? 'Loading the view' : `Opening the ${what}`;
  return what === 'view'
    ? 'The view did not load. Move the floor again'
    : `The ${what} did not load. Tap it again`;
}

export default function Hint({ notice, ...props }) {
  const { floor, phase } = props;
  const aboveFlat = floor.top > HINT_LINE && FLAT_IS_OUT.includes(phase);

  return (
    <div className="foot">
      <p
        className="pill"
        role="status"
        data-loading={(notice && !notice.failed) || undefined}
        data-above-flat={aboveFlat || undefined}
        style={aboveFlat ? { '--flat-top': floor.top / TOWER.height } : undefined}
      >
        {notice ? noticeText(notice) : hintFor(props)}
      </p>
      <p className="foot__note">Artist’s impression.</p>
    </div>
  );
}

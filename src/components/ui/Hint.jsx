import { PHASE } from '../../state/experienceReducer.js';
import './Hint.css';

function hintFor(floor, phase) {
  if (phase !== PHASE.TOWER) return 'Tap Back to choose another floor';
  return floor.extractable ? 'Move the floor, or tap the flat' : 'This is the lobby. Move up a floor';
}

export default function Hint({ floor, phase }) {
  return (
    <div className="foot">
      <p className="pill" role="status">{hintFor(floor, phase)}</p>
      <p className="foot__note">Artist’s impression.</p>
    </div>
  );
}

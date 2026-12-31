import { VIEWS, viewFor } from '../../data/views.js';
import Picture from '../ui/Picture.jsx';
import './OutsideView.css';

/**
 * The view from the balcony, over the whole screen. The low view is always
 * underneath and the high one fades over it, so the tower never shows through
 * while they change. Mounted early and hidden, so both are ready in advance.
 */
export default function OutsideView({ open, floorNumber }) {
  const shown = viewFor(floorNumber);

  return (
    <div className="scene" data-open={open || undefined} inert={!open}>
      <Picture
        src={VIEWS.low}
        alt={shown === 'low' ? `The view from floor ${floorNumber}: treetops, a street and the houses opposite` : ''}
      />
      <Picture
        className="view__high"
        data-shown={shown === 'high' || undefined}
        src={VIEWS.high}
        alt={shown === 'high' ? `The view from floor ${floorNumber}: over the city to a lake and hills` : ''}
      />
    </div>
  );
}

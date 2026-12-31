import { BEDROOM_IN_FLAT as AREA } from '../../data/bedroom.js';
import { pctX, pctY } from '../../data/tower.js';
import './Bedroom.css';

/** Tap target over the bedroom in the open flat; shares the flat's coordinates. */
export default function BedroomButton({ ref, onClick }) {
  return (
    <button
      ref={ref}
      type="button"
      className="bedroom-button"
      data-pulse
      style={{
        left: pctX(AREA.left),
        top: pctY(AREA.top),
        width: pctX(AREA.right - AREA.left),
        height: pctY(AREA.bottom - AREA.top),
      }}
      aria-label="Go into the bedroom"
      onClick={onClick}
    />
  );
}

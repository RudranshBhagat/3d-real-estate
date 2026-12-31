import { ChevronDown, ChevronUp } from 'lucide-react';
import { FLOOR_COUNT } from '../../data/floors.js';
import './FloorSelector.css';

const KEY_STEPS = {
  ArrowUp: 1,
  ArrowRight: 1,
  ArrowDown: -1,
  ArrowLeft: -1,
  PageUp: 5,
  PageDown: -5,
  Home: -FLOOR_COUNT,
  End: FLOOR_COUNT,
};

/** "Floor 19" label, vertical slider and single-floor steps, over the photo. */
export default function FloorSelector({ floor, disabled, onSelect }) {
  const selectFromPointer = (event) => {
    const track = event.currentTarget.firstElementChild.getBoundingClientRect();
    const fromBottom = (track.bottom - event.clientY) / track.height;
    onSelect(1 + Math.round(fromBottom * (FLOOR_COUNT - 1)));
  };

  const onKeyDown = (event) => {
    const step = KEY_STEPS[event.key];
    if (!step || disabled) return;
    event.preventDefault();
    onSelect(floor.number + step);
  };

  return (
    <div className="selector" inert={disabled}>
      <p className="pill" aria-hidden="true">Floor {floor.number}</p>
      <button
        type="button"
        className="selector__step"
        aria-label="One floor up"
        data-pulse={!floor.extractable || undefined}
        disabled={floor.number === FLOOR_COUNT}
        onClick={() => onSelect(floor.number + 1)}
      >
        <ChevronUp size={18} aria-hidden="true" />
      </button>
      <div
        className="selector__slider"
        role="slider"
        tabIndex={0}
        aria-label="Floor"
        aria-orientation="vertical"
        aria-valuemin={1}
        aria-valuemax={FLOOR_COUNT}
        aria-valuenow={floor.number}
        aria-valuetext={`Floor ${floor.number}, ${floor.label}`}
        onKeyDown={onKeyDown}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          selectFromPointer(event);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) selectFromPointer(event);
        }}
      >
        <div
          className="selector__track"
          style={{ '--value': (floor.number - 1) / (FLOOR_COUNT - 1) }}
        >
          <span className="selector__thumb" />
        </div>
      </div>
      <button
        type="button"
        className="selector__step"
        aria-label="One floor down"
        disabled={floor.number === 1}
        onClick={() => onSelect(floor.number - 1)}
      >
        <ChevronDown size={18} aria-hidden="true" />
      </button>
    </div>
  );
}

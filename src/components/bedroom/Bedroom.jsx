import { useState } from 'react';
import { BEDROOM, DAY, dayProgress, formatTime } from '../../data/bedroom.js';
import Picture from '../ui/Picture.jsx';
import SunClip from './SunClip.jsx';
import './Bedroom.css';

/**
 * The bedroom from 7 in the morning to 6 in the evening. The two pictures fade
 * into each other with the slider; the sunlight clip, if there is one, covers
 * them as soon as it is ready.
 */
export default function Bedroom({ open, sliderRef }) {
  const [minutes, setMinutes] = useState(DAY.start);
  const [moved, setMoved] = useState(false);
  const progress = dayProgress(minutes);
  const time = formatTime(minutes);

  return (
    <div className="scene" data-open={open || undefined} inert={!open}>
      <Picture src={BEDROOM.morning} alt="The bedroom, with a balcony behind a full-width window" />
      <Picture src={BEDROOM.evening} alt="" style={{ opacity: progress }} />
      {BEDROOM.clip && <SunClip src={BEDROOM.clip} progress={progress} />}

      <div className="time" data-pulse={(open && !moved) || undefined}>
        <output className="time__label" aria-hidden="true">{time}</output>
        <input
          ref={sliderRef}
          className="time__slider"
          type="range"
          min={DAY.start}
          max={DAY.end}
          step={DAY.step}
          value={minutes}
          aria-label="Time of day"
          aria-valuetext={time}
          style={{ '--value': progress }}
          onChange={(event) => {
            setMinutes(event.target.valueAsNumber);
            setMoved(true);
          }}
        />
      </div>
    </div>
  );
}

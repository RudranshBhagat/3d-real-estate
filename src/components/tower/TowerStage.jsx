import { useState } from 'react';
import { FLOORS } from '../../data/floors.js';
import { TOWER, pctX, pctY } from '../../data/tower.js';
import './TowerStage.css';

const bandStyle = ({ top, bottom }) => ({
  left: pctX(TOWER.slabLeft),
  width: pctX(TOWER.slabRight - TOWER.slabLeft),
  top: pctY(top),
  height: pctY(bottom - top + 1),
});

/**
 * The tower photo and everything registered to it. The canvas always has the
 * photo's own proportions, so percentages map exactly onto source pixels. It
 * covers the screen: a phone that is not exactly 9:16 crops its edges equally.
 */
export default function TowerStage({ floor, interactive, covered, flatRef, onReady, onSelect, onExtract, children }) {
  const [hovered, setHovered] = useState(null);
  const [ready, setReady] = useState(false);

  return (
    <div className="canvas" data-ready={ready || undefined} inert={covered}>
      <img
        className="canvas__image"
        src={TOWER.src}
        width={TOWER.width}
        height={TOWER.height}
        alt="ESTORA, a 22-floor stone tower with full-width glass balconies"
        draggable="false"
        fetchPriority="high"
        onLoad={() => {
          setReady(true);
          onReady();
        }}
      />

      {interactive && (
        <>
          {/* Pointer shortcut only: keyboard users have the floor slider. */}
          <div aria-hidden="true" onPointerLeave={() => setHovered(null)}>
            {FLOORS.map((item) => (
              <div
                key={item.number}
                className="floor-hit"
                data-floor={item.number}
                data-hovered={hovered === item.number || undefined}
                style={bandStyle(item)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(item.number)}
                onClick={() => onSelect(item.number)}
              />
            ))}
          </div>
          <button
            ref={flatRef}
            type="button"
            className="flat-button"
            style={bandStyle(floor)}
            aria-label={floor.extractable ? `Open the flat on floor ${floor.number}` : 'Lobby, no flat to open'}
            aria-disabled={!floor.extractable}
            onClick={onExtract}
          />
          {/* Drawn separately: it glides between floors, the button never does. */}
          <div
            className="floor-frame"
            data-pulse={floor.extractable || undefined}
            style={bandStyle(floor)}
          />
        </>
      )}
      {children}
    </div>
  );
}

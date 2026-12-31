import { useEffect, useLayoutEffect, useReducer, useRef } from 'react';
import { experienceReducer, initialState, PHASE } from './state/experienceReducer.js';
import { getFloor } from './data/floors.js';
import { loadSlabArtwork } from './data/slabArtwork.js';
import TowerStage from './components/tower/TowerStage.jsx';
import FloorSelector from './components/tower/FloorSelector.jsx';
import FloorExtraction from './components/extraction/FloorExtraction.jsx';
import BackButton from './components/ui/BackButton.jsx';
import Hint from './components/ui/Hint.jsx';

export default function App() {
  const [{ phase, floor: floorNumber }, dispatch] = useReducer(experienceReducer, initialState);
  const flatRef = useRef(null);
  const floor = getFloor(floorNumber);
  const atTower = phase === PHASE.TOWER;

  useEffect(() => {
    if (atTower) return undefined;
    const onKey = (event) => event.key === 'Escape' && dispatch({ type: 'return' });
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [atTower]);

  // Back has just disappeared: hand focus to the flat it returned to.
  const wasAtTower = useRef(true);
  useLayoutEffect(() => {
    if (atTower && !wasAtTower.current) flatRef.current.focus({ preventScroll: true });
    wasAtTower.current = atTower;
  }, [atTower]);

  useEffect(() => {
    loadSlabArtwork().catch(() => {});
  }, []);

  const openFlat = () =>
    loadSlabArtwork().then(
      () => dispatch({ type: 'extract', floor: floorNumber }),
      () => {},
    );

  const selectFloor = (number) => dispatch({ type: 'selectFloor', floor: number });

  return (
    <main className="screen" data-phase={phase}>
      <TowerStage
        floor={floor}
        interactive={atTower}
        flatRef={flatRef}
        onSelect={selectFloor}
        onExtract={openFlat}
      >
        {!atTower && (
          <FloorExtraction
            floor={floor}
            returning={phase === PHASE.RETURNING}
            onExtracted={() => dispatch({ type: 'extracted' })}
            onReturned={() => dispatch({ type: 'returned' })}
          />
        )}
      </TowerStage>

      <h1 className="project-name">Aurelia Residences</h1>
      <FloorSelector floor={floor} disabled={!atTower} onSelect={selectFloor} />
      {!atTower && (
        <BackButton pulse={phase === PHASE.EXTRACTED} onClick={() => dispatch({ type: 'return' })} />
      )}
      <Hint floor={floor} phase={phase} />
    </main>
  );
}

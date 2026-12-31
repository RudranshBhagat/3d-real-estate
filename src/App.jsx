import { useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react';
import { experienceReducer, initialState, PHASE } from './state/experienceReducer.js';
import { getFloor } from './data/floors.js';
import { loadSlabArtwork } from './data/slabArtwork.js';
import { loadView } from './data/views.js';
import { useLoader } from './hooks/useLoader.js';
import { BEDROOM, loadBedroom } from './data/bedroom.js';
import TowerStage from './components/tower/TowerStage.jsx';
import FloorSelector from './components/tower/FloorSelector.jsx';
import FloorExtraction from './components/extraction/FloorExtraction.jsx';
import OutsideView from './components/view/OutsideView.jsx';
import Bedroom from './components/bedroom/Bedroom.jsx';
import BedroomButton from './components/bedroom/BedroomButton.jsx';
import BackButton from './components/ui/BackButton.jsx';
import Hint from './components/ui/Hint.jsx';

/** How long the slider has to rest before the view opens. */
const SETTLE_MS = 250;

export default function App() {
  const [{ phase, floor: floorNumber, viewFloor, settling }, dispatch] = useReducer(
    experienceReducer,
    initialState,
  );
  const [towerReady, setTowerReady] = useState(false);
  const { notice, load, stop } = useLoader();
  const flatRef = useRef(null);
  const bedroomRef = useRef(null);
  const timeRef = useRef(null);
  const floor = getFloor(floorNumber);
  const atTower = phase === PHASE.TOWER;
  const inView = phase === PHASE.VIEW;
  const inBedroom = phase === PHASE.BEDROOM;
  const flatOpen = phase === PHASE.EXTRACTED;

  useEffect(() => {
    if (atTower) return undefined;
    const onKey = (event) => event.key === 'Escape' && dispatch({ type: 'return' });
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [atTower]);

  // Whatever was just used may be gone: hand focus to what comes next.
  const previousPhase = useRef(phase);
  useLayoutEffect(() => {
    const previous = previousPhase.current;
    previousPhase.current = phase;
    if (previous === phase) return;
    let next = null;
    if (phase === PHASE.BEDROOM) next = timeRef.current;
    else if (previous === PHASE.BEDROOM) next = bedroomRef.current;
    // After a view the floor slider may still have the focus, and keeps it.
    else if (phase === PHASE.TOWER && document.activeElement === document.body) next = flatRef.current;
    next?.focus({ preventScroll: true });
  }, [phase]);

  // Another floor or screen: whatever was still loading is no longer wanted.
  useEffect(() => stop, [phase, floorNumber, stop]);

  // The slider has stopped: show the view, as soon as its picture is there.
  useEffect(() => {
    if (!settling) return undefined;
    const timer = setTimeout(
      () => load('view', loadView(floorNumber), () => dispatch({ type: 'showView' })),
      SETTLE_MS,
    );
    return () => clearTimeout(timer);
  }, [settling, floorNumber, load]);

  useEffect(() => {
    loadSlabArtwork().catch(() => {});
  }, []);

  // Fetched ahead, after what is on screen: the view from here, then the other.
  useEffect(() => {
    if (!towerReady) return;
    const quietly = (number) => loadView(number).catch(() => {});
    quietly(initialState.floor).then(() => quietly(1));
  }, [towerReady]);

  useEffect(() => {
    if (BEDROOM && flatOpen) loadBedroom().catch(() => {});
  }, [flatOpen]);

  const openFlat = () => {
    if (!floor.extractable) return;
    // The flat was asked for last: a view that is still to come is dropped.
    dispatch({ type: 'selectFloor', floor: floorNumber });
    load('flat', loadSlabArtwork(), () => dispatch({ type: 'extract', floor: floorNumber }));
  };

  const enterBedroom = () =>
    load('bedroom', loadBedroom(), () => dispatch({ type: 'enterBedroom' }));

  const back = () => dispatch({ type: 'return' });

  return (
    <main className="screen" data-phase={phase}>
      <TowerStage
        floor={floor}
        interactive={atTower}
        covered={inView || inBedroom}
        flatRef={flatRef}
        onReady={() => setTowerReady(true)}
        onSelect={(number) => dispatch({ type: 'selectFloor', floor: number })}
        onExtract={openFlat}
      >
        {!atTower && !inView && (
          <FloorExtraction
            floor={floor}
            returning={phase === PHASE.RETURNING}
            onExtracted={() => dispatch({ type: 'extracted' })}
            onReturned={() => dispatch({ type: 'returned' })}
          >
            {BEDROOM && flatOpen && <BedroomButton ref={bedroomRef} onClick={enterBedroom} />}
          </FloorExtraction>
        )}
      </TowerStage>

      <OutsideView open={inView} floorNumber={inView ? viewFloor : floorNumber} />
      {BEDROOM && (flatOpen || inBedroom || phase === PHASE.RETURNING) && <Bedroom open={inBedroom} sliderRef={timeRef} />}

      <h1 className="project-name">ESTORA</h1>
      <FloorSelector
        floor={floor}
        disabled={!atTower && !inView}
        pulseUp={atTower && !floor.extractable}
        onSelect={(number) => dispatch({ type: 'moveFloor', floor: number })}
      />
      {!atTower && (
        <BackButton takeFocus={!inView} pulse={inView || (flatOpen && !BEDROOM)} onClick={back} />
      )}
      <Hint floor={floor} viewFloor={viewFloor} phase={phase} notice={notice} hasBedroom={Boolean(BEDROOM)} />
    </main>
  );
}

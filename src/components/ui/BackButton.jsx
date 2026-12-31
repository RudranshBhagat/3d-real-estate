import { useEffect, useRef } from 'react';
import './BackButton.css';

export default function BackButton({ pulse, onClick }) {
  const ref = useRef(null);
  useEffect(() => ref.current.focus({ preventScroll: true }), []);

  return (
    <button ref={ref} type="button" className="back" data-pulse={pulse || undefined} onClick={onClick}>
      Back
    </button>
  );
}

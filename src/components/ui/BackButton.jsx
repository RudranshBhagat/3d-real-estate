import { useEffect, useRef } from 'react';
import './BackButton.css';

export default function BackButton({ takeFocus, pulse, onClick }) {
  const ref = useRef(null);
  // Over a view the floor slider is still in use, so it keeps the focus.
  useEffect(() => {
    if (takeFocus) ref.current.focus({ preventScroll: true });
  }, []);

  return (
    <button ref={ref} type="button" className="back" data-pulse={pulse || undefined} onClick={onClick}>
      Back
    </button>
  );
}

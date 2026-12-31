import { useCallback, useRef, useState } from 'react';

/** Loads that are quicker than this never show the indicator. */
const QUIET_MS = 150;

/**
 * One load at a time, for whatever was tapped last.
 *   notice  null, or { what, failed } for the hint to show
 *   load    runs `then` once `promise` is there, unless stopped or replaced
 *   stop    forgets the load and its notice
 */
export function useLoader() {
  const [notice, setNotice] = useState(null);
  const request = useRef({ id: 0, timer: 0 });

  const stop = useCallback(() => {
    request.current.id += 1;
    clearTimeout(request.current.timer);
    setNotice(null);
  }, []);

  const load = useCallback(
    (what, promise, then) => {
      stop();
      const { id } = request.current;
      request.current.timer = setTimeout(() => setNotice({ what, failed: false }), QUIET_MS);
      promise.then(
        () => {
          if (id !== request.current.id) return;
          stop();
          then();
        },
        () => {
          if (id !== request.current.id) return;
          stop();
          setNotice({ what, failed: true });
        },
      );
    },
    [stop],
  );

  return { notice, load, stop };
}

import { useEffect, useRef, useState } from 'react';

/** Seeking to the very end can show an empty frame, so stop just before it. */
const END_MARGIN = 0.05;

/**
 * The sunlight clip, never played: `progress` (0 to 1) moves through it. It is
 * loaded completely first, because seeking in a half-loaded file stutters.
 */
export default function SunClip({ src, progress }) {
  const videoRef = useRef(null);
  const target = useRef(progress);
  const requested = useRef(null);
  const [url, setUrl] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const request = new AbortController();
    let objectUrl;
    fetch(src, { signal: request.signal })
      .then((response) => (response.ok ? response.blob() : Promise.reject(response.status)))
      .then((blob) => {
        if (request.signal.aborted) return;
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
      })
      // The two pictures underneath keep working without the clip.
      .catch(() => {});
    return () => {
      request.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src]);

  // One seek at a time: when it lands, go on to wherever the slider is by then.
  // The first one also makes iPhones, which do not preload, fetch a frame.
  const seek = () => {
    const video = videoRef.current;
    if (!video?.duration || video.seeking) return;
    const time = target.current * Math.max(0, video.duration - END_MARGIN);
    // Compared with what was asked for: browsers may land on a nearby frame.
    if (requested.current === time) {
      setReady(true);
    } else {
      requested.current = time;
      video.currentTime = time;
    }
  };

  useEffect(() => {
    target.current = progress;
    seek();
  }, [progress]);

  if (!url) return null;
  return (
    <video
      ref={videoRef}
      className="scene__picture sun-clip"
      data-ready={ready || undefined}
      src={url}
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      onLoadedMetadata={seek}
      onSeeked={seek}
      onError={() => setUrl(null)}
    />
  );
}

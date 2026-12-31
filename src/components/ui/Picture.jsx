import { useImageReady } from '../../hooks/useImageReady.js';

/**
 * A full-screen picture that only appears once loadImage() has it. So it is
 * never half drawn, and still works if the first attempt to load it failed.
 */
export default function Picture({ src, className = '', ...props }) {
  const ready = useImageReady(src);
  return (
    <img
      {...props}
      className={`scene__picture ${className}`}
      src={ready ? src : undefined}
      draggable="false"
    />
  );
}

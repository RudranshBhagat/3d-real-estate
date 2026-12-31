import { useImageReady } from '../../hooks/useImageReady.js';
import Picture from '../ui/Picture.jsx';

/**
 * One picture of the bedroom. Where the screen is wider or taller than the
 * picture, the room carries on out of focus, mirrored from the picture's edges,
 * so the picture itself is never stretched, nor cut to fill the screen.
 */
export default function Room({ src, alt, opacity }) {
  const ready = useImageReady(src);
  return (
    <div className="room" style={{ opacity }}>
      <div className="room__beyond" style={ready ? { '--room': `url("${src}")` } : undefined} />
      <Picture src={src} alt={alt} />
    </div>
  );
}

import { useSyncExternalStore } from 'react';
import { isLoaded, onImageLoaded } from '../data/loadImage.js';

/** True once loadImage() has the picture. */
export const useImageReady = (src) => useSyncExternalStore(onImageLoaded, () => isLoaded(src));

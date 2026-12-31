const loading = new Map();
const loaded = new Set();
const listeners = new Set();

/** Resolves once the picture is decoded; a failed load is retried next time. */
export function loadImage(src) {
  if (!loading.has(src)) {
    const image = new Image();
    image.src = src;
    loading.set(
      src,
      image.decode().then(
        () => {
          loaded.add(src);
          listeners.forEach((notify) => notify());
          return image;
        },
        (error) => {
          loading.delete(src);
          throw error;
        },
      ),
    );
  }
  return loading.get(src);
}

export const isLoaded = (src) => loaded.has(src);

export function onImageLoaded(notify) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

/**
 * Tiny event bus that lets the hero, mandala and nav wait for the
 * preloader to exit before starting their own entrance choreography.
 * Module-level state is safe here: every consumer is a client
 * component sharing the same bundle instance.
 */

let done = false;
const subscribers = new Set<() => void>();

export const SESSION_KEY = "ska-has-loaded";

export function markPreloaderDone() {
  done = true;
  subscribers.forEach((fn) => fn());
  subscribers.clear();
}

export function isPreloaderDone() {
  return done;
}

/** Calls `cb` when the preloader finishes (immediately if it already has). */
export function onPreloaderDone(cb: () => void): () => void {
  if (done) {
    cb();
    return () => {};
  }
  subscribers.add(cb);
  return () => {
    subscribers.delete(cb);
  };
}

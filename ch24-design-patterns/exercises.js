import { log } from "../shared/utils/log.js";

/**
 * Exercise: Observer pattern
 */
export function createSubject() {
  const observers = new Set();
  return {
    subscribe(fn) { observers.add(fn); },
    unsubscribe(fn) { observers.delete(fn); },
    notify(data) { observers.forEach(fn => fn(data)); }
  };
}

const subject = createSubject();
subject.subscribe(d => log("ch24", "observer got:", d));
subject.notify("event");

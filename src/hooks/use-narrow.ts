import { useSyncExternalStore } from "react";

// Phones, and tablets held upright. The same query as in the stylesheets
const narrow = matchMedia("(max-width: 800px), (max-aspect-ratio: 1)");
const subscribe = (change: () => void) => {
  narrow.addEventListener("change", change);
  return () => narrow.removeEventListener("change", change);
};

export const useNarrow = () => useSyncExternalStore(subscribe, () => narrow.matches);

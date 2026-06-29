"use client";

import * as React from "react";

const KEY = "psyconnect:favorites";

/** Lightweight favorites store backed by localStorage (demo-only). */
export function useFavorites() {
  const [favorites, setFavorites] = React.useState<string[]>([]);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setFavorites(JSON.parse(raw));
    } catch {
      // ignore
    }
    setReady(true);
  }, []);

  const toggle = React.useCallback((id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return { favorites, toggle, ready };
}

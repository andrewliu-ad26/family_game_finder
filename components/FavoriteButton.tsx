"use client";

import { useEffect, useState } from "react";

const storageKey = "family-game-favorites";

function readFavorites(): string[] {
  try { return JSON.parse(localStorage.getItem(storageKey) || "[]"); } catch { return []; }
}

export function FavoriteButton({ slug, showLabel = false }: { slug: string; showLabel?: boolean }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const sync = () => setSaved(readFavorites().includes(slug));
    sync();
    window.addEventListener("favorites-changed", sync);
    return () => window.removeEventListener("favorites-changed", sync);
  }, [slug]);
  function toggle() {
    const current = readFavorites();
    const next = current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug];
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* favorites remain optional */ }
    setSaved(next.includes(slug));
    window.dispatchEvent(new Event("favorites-changed"));
  }
  return <button type="button" className={`favorite-button ${saved ? "is-saved" : ""}`} onClick={toggle} aria-pressed={saved} aria-label={saved ? "Remove from favorites" : "Save to favorites"}><span aria-hidden="true">{saved ? "♥" : "♡"}</span>{showLabel && (saved ? " Saved" : " Save")}</button>;
}

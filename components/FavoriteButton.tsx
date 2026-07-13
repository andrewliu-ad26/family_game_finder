"use client";

import { useEffect, useState } from "react";
import { ui, type Locale } from "@/lib/i18n";

const storageKey = "family-game-favorites";

function readFavorites(): string[] {
  try { return JSON.parse(localStorage.getItem(storageKey) || "[]"); } catch { return []; }
}

export function FavoriteButton({ slug, showLabel = false, locale = "en" }: { slug: string; showLabel?: boolean; locale?: Locale }) {
  const copy = ui[locale];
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
  return <button type="button" className={`favorite-button ${saved ? "is-saved" : ""}`} onClick={toggle} aria-pressed={saved} aria-label={saved ? copy.removeFavorite : copy.saveFavorite}><span aria-hidden="true">{saved ? "♥" : "♡"}</span>{showLabel && (saved ? ` ${copy.saved}` : ` ${copy.save}`)}</button>;
}

"use client";

import { localeOptions, type Locale } from "@/lib/i18n";

export function LanguageSelector({ locale, label }: { locale: Locale; label: string }) {
  function changeLanguage(next: Locale) {
    document.cookie = `family-game-language=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    try { localStorage.setItem("family-game-language", next); } catch { /* cookie remains sufficient */ }
    window.location.reload();
  }

  return (
    <label className="language-selector">
      <span className="sr-only">{label}</span>
      <span aria-hidden="true">文/A</span>
      <select aria-label={label} value={locale} onChange={(event) => changeLanguage(event.target.value as Locale)}>
        {localeOptions.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
      </select>
    </label>
  );
}

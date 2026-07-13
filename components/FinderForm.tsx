import { ui, type Locale } from "@/lib/i18n";

type Props = { compact?: boolean; defaults?: Record<string, string | number | undefined>; locale?: Locale };

export function FinderForm({ compact = false, defaults = {}, locale = "en" }: Props) {
  const copy = ui[locale];
  return (
    <form action="/games" className={`finder ${compact ? "finder-compact" : ""}`}>
      <fieldset>
        <legend>{compact ? copy.updateSearch : copy.finderTitle}</legend>
        <div className="form-grid primary-fields">
          <label>{copy.players}
            <input name="players" type="number" min="2" max="30" defaultValue={defaults.players ?? 4} required />
          </label>
          <label>{copy.youngest}
            <input name="minAge" type="number" min="2" max="17" defaultValue={defaults.minAge ?? 5} required />
          </label>
          <label>{copy.oldest}
            <input name="maxAge" type="number" min="2" max="17" defaultValue={defaults.maxAge ?? 10} required />
          </label>
        </div>
        <div className="choice-group">
          <span className="group-label">{copy.where}</span>
          <div className="segmented">
            {[["indoor", copy.indoors], ["outdoor", copy.outdoors], ["either", copy.either]].map(([value, label]) => (
              <label key={value}><input type="radio" name="setting" value={value} defaultChecked={(defaults.setting ?? "either") === value} /><span>{label}</span></label>
            ))}
          </div>
        </div>
      </fieldset>
      <details className="optional-filters" open={compact}>
        <summary>{copy.moreFilters} <span>{copy.optional}</span></summary>
        <div className="form-grid optional-grid">
          <label>{copy.mood}
            <select name="category" defaultValue={defaults.category ?? ""}><option value="">{copy.surprise}</option><option value="active">{copy.active}</option><option value="quiet">{copy.quiet}</option><option value="creative">{copy.creative}</option><option value="educational">{copy.educational}</option><option value="teamwork">{copy.teamwork}</option><option value="party">{copy.party}</option></select>
          </label>
          <label>{copy.timeAvailable}
            <select name="maxDuration" defaultValue={defaults.maxDuration ?? ""}><option value="">{copy.anyLength}</option><option value="10">{copy.minutes10}</option><option value="20">{copy.minutes20}</option><option value="45">{copy.minutes45}</option></select>
          </label>
          <label>{copy.supplies}
            <select name="equipmentLevel" defaultValue={defaults.equipmentLevel ?? ""}><option value="">{copy.anything}</option><option value="none">{copy.noSupplies}</option><option value="household">{copy.household}</option><option value="special">{copy.special}</option></select>
          </label>
          <label>{copy.activity}
            <select name="activityLevel" defaultValue={defaults.activityLevel ?? ""}><option value="">{copy.anyLevel}</option><option value="low">{copy.low}</option><option value="medium">{copy.medium}</option><option value="high">{copy.high}</option></select>
          </label>
          <label>{copy.playStyle}
            <select name="playStyle" defaultValue={defaults.playStyle ?? ""}><option value="">{copy.either}</option><option value="cooperative">{copy.cooperative}</option><option value="competitive">{copy.competitive}</option></select>
          </label>
          <label>{copy.accessibility}
            <select name="accessibility" defaultValue={defaults.accessibility ?? ""}><option value="">{copy.noPreference}</option><option value="seated">{copy.seated}</option><option value="low-mobility">{copy.lowMobility}</option><option value="low-noise">{copy.lowNoise}</option><option value="visual-simple">{copy.visualSimple}</option></select>
          </label>
        </div>
      </details>
      <button className="button primary-button" type="submit">{copy.findGames} <span aria-hidden="true">→</span></button>
      {!compact && <p className="form-note">{copy.formNote}</p>}
    </form>
  );
}

type Props = { compact?: boolean; defaults?: Record<string, string | number | undefined> };

export function FinderForm({ compact = false, defaults = {} }: Props) {
  return (
    <form action="/games" className={`finder ${compact ? "finder-compact" : ""}`}>
      <fieldset>
        <legend>{compact ? "Update your search" : "Who’s ready to play?"}</legend>
        <div className="form-grid primary-fields">
          <label>Players
            <input name="players" type="number" min="2" max="30" defaultValue={defaults.players ?? 4} required />
          </label>
          <label>Youngest age
            <input name="minAge" type="number" min="2" max="17" defaultValue={defaults.minAge ?? 5} required />
          </label>
          <label>Oldest age
            <input name="maxAge" type="number" min="2" max="17" defaultValue={defaults.maxAge ?? 10} required />
          </label>
        </div>
        <div className="choice-group">
          <span className="group-label">Where are you playing?</span>
          <div className="segmented">
            {[["indoor", "Indoors"], ["outdoor", "Outdoors"], ["either", "Either"]].map(([value, label]) => (
              <label key={value}><input type="radio" name="setting" value={value} defaultChecked={(defaults.setting ?? "either") === value} /><span>{label}</span></label>
            ))}
          </div>
        </div>
      </fieldset>
      <details className="optional-filters" open={compact}>
        <summary>More ways to narrow it down <span>Optional</span></summary>
        <div className="form-grid optional-grid">
          <label>Game mood
            <select name="category" defaultValue={defaults.category ?? ""}><option value="">Surprise us</option><option value="active">Active</option><option value="quiet">Quiet</option><option value="creative">Creative</option><option value="educational">Educational</option><option value="teamwork">Teamwork</option><option value="party">Party</option></select>
          </label>
          <label>Time available
            <select name="maxDuration" defaultValue={defaults.maxDuration ?? ""}><option value="">Any length</option><option value="10">10 minutes</option><option value="20">20 minutes</option><option value="45">45 minutes</option></select>
          </label>
          <label>Supplies
            <select name="equipmentLevel" defaultValue={defaults.equipmentLevel ?? ""}><option value="">Anything</option><option value="none">No supplies</option><option value="household">Household items</option><option value="special">Special supplies okay</option></select>
          </label>
          <label>Activity level
            <select name="activityLevel" defaultValue={defaults.activityLevel ?? ""}><option value="">Any level</option><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select>
          </label>
          <label>Play style
            <select name="playStyle" defaultValue={defaults.playStyle ?? ""}><option value="">Either</option><option value="cooperative">Cooperative</option><option value="competitive">Competitive</option></select>
          </label>
          <label>Accessibility
            <select name="accessibility" defaultValue={defaults.accessibility ?? ""}><option value="">No preference</option><option value="seated">Seated play</option><option value="low-mobility">Low mobility</option><option value="low-noise">Low noise</option><option value="visual-simple">Visual simplicity</option></select>
          </label>
        </div>
      </details>
      <button className="button primary-button" type="submit">Find our games <span aria-hidden="true">→</span></button>
      {!compact && <p className="form-note">No sign-up. No personal details. Just good games.</p>}
    </form>
  );
}

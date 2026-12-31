import React from "react";
import { X } from "lucide-react";

export default function SettingsDialog({ settingsDialog, theme, setTheme }) {
  return (
    <dialog ref={settingsDialog} className="dialog settings-dialog" aria-labelledby="settings-title">
      <button className="close" aria-label="Close settings" onClick={() => settingsDialog.current.close()}><X /></button>
      <h2 id="settings-title">Settings</h2>
      <fieldset className="theme-options">
        <legend>Appearance</legend>
        {[["auto", "Auto", "Follow your system theme"], ["light", "Light", "A bright, clear workspace"], ["dark", "Dark", "A softer view in low light"]].map(([value, label, description]) => (
          <label key={value}>
            <input type="radio" name="theme" value={value} checked={theme === value} onChange={() => setTheme(value)} />
            <span><strong>{label}</strong><small>{description}</small></span>
          </label>
        ))}
      </fieldset>
      <p className="mock-note">Your appearance preference is saved in this browser.</p>
      <button className="primary full" onClick={() => settingsDialog.current.close()}>Done</button>
    </dialog>
  );
}

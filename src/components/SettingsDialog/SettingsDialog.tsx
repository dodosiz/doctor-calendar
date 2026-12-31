import type { Dispatch, RefObject, SetStateAction } from "react";
import styles from "../../styles/Dialog.module.css";
import sharedStyles from "../../styles/shared.module.css";
import { X } from "lucide-react";
import type { Theme } from "../../calendarData";

type SettingsDialogProps = {
  settingsDialog: RefObject<HTMLDialogElement | null>;
  theme: Theme;
  setTheme: Dispatch<SetStateAction<Theme>>;
};

export default function SettingsDialog({
  settingsDialog,
  theme,
  setTheme,
}: SettingsDialogProps) {
  return (
    <dialog ref={settingsDialog} className={`${styles.dialog} ${styles["settings-dialog"]}`} aria-labelledby="settings-title">
      <button className={styles.close} aria-label="Close settings" onClick={() => settingsDialog.current?.close()}><X /></button>
      <h2 id="settings-title">Settings</h2>
      <fieldset className={styles["theme-options"]}>
        <legend>Appearance</legend>
        {([["auto", "Auto", "Follow your system theme"], ["light", "Light", "A bright, clear workspace"], ["dark", "Dark", "A softer view in low light"]] as const).map(([value, label, description]) => (
          <label key={value}>
            <input type="radio" name="theme" value={value} checked={theme === value} onChange={() => setTheme(value)} />
            <span><strong>{label}</strong><small>{description}</small></span>
          </label>
        ))}
      </fieldset>
      <p className={styles["mock-note"]}>Your appearance preference is saved in this browser.</p>
      <button className={`${sharedStyles.primary} ${styles.full}`} onClick={() => settingsDialog.current?.close()}>Done</button>
    </dialog>
  );
}

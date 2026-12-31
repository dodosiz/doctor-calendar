import type { Dispatch, RefObject, SetStateAction } from "react";
import styles from "../../styles/Dialog.module.css";
import sharedStyles from "../../styles/shared.module.css";
import { X } from "lucide-react";
import type { Theme } from "../../calendarData";
import { el } from "../../locales";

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
      <button className={styles.close} aria-label={el.settings.close} onClick={() => settingsDialog.current?.close()}><X /></button>
      <h2 id="settings-title">{el.settings.title}</h2>
      <fieldset className={styles["theme-options"]}>
        <legend>{el.settings.appearance}</legend>
        {([["auto", el.settings.automatic, el.settings.followSystem], ["light", el.settings.light, el.settings.lightDescription], ["dark", el.settings.dark, el.settings.darkDescription]] as const).map(([value, label, description]) => (
          <label key={value}>
            <input type="radio" name="theme" value={value} checked={theme === value} onChange={() => setTheme(value)} />
            <span><strong>{label}</strong><small>{description}</small></span>
          </label>
        ))}
      </fieldset>
      <p className={styles["mock-note"]}>{el.settings.savedPreference}</p>
      <button className={`${sharedStyles.primary} ${styles.full}`} onClick={() => settingsDialog.current?.close()}>{el.settings.done}</button>
    </dialog>
  );
}

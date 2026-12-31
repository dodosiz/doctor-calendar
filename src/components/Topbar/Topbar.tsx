import type { RefObject } from "react";
import styles from "./Topbar.module.css";
import sharedStyles from "../../styles/shared.module.css";
import { el } from "../../locales";
import { Settings, Sprout } from "lucide-react";

type TopbarProps = {
  settingsDialog: RefObject<HTMLDialogElement | null>;
};

export default function Topbar({ settingsDialog }: TopbarProps) {
  return (
    <header className={styles.topbar}>
      <div className={styles.breadcrumb}>
        <Sprout size={32} /> {el.brand} <span>{el.topbar.calendar}</span>
      </div>
      <div className={styles["top-actions"]}>
        <button className={`${sharedStyles.secondary} ${styles["settings-button"]}`} onClick={() => settingsDialog.current?.showModal()}>
          <Settings size={18} /> {el.topbar.settings}
        </button>
      </div>
    </header>
  );
}

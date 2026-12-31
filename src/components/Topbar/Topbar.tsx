import type { Dispatch, RefObject, SetStateAction } from "react";
import styles from "./Topbar.module.css";
import sharedStyles from "../../styles/shared.module.css";
import { Search, Settings } from "lucide-react";

type TopbarProps = {
  settingsDialog: RefObject<HTMLDialogElement | null>;
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
};

export default function Topbar({
  settingsDialog,
  search,
  setSearch,
}: TopbarProps) {
  return (
    <header className={styles.topbar}>
      <div className={styles.breadcrumb}>
        Workspace <span>/</span> <strong>Calendar</strong>
      </div>
      <div className={styles["top-actions"]}>
        <button className={`${sharedStyles.secondary} ${styles["settings-button"]}`} onClick={() => settingsDialog.current?.showModal()}>
          <Settings size={18} /> Settings
        </button>
        <label className={styles.search}>
          <Search size={16} />
          <input
            aria-label="Search appointments"
            placeholder="Search appointments"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>
    </header>
  );
}

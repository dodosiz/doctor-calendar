import React from "react";
import { Search, Settings } from "lucide-react";

export default function Topbar({ settingsDialog, search, setSearch }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        Workspace <span>/</span> <strong>Calendar</strong>
      </div>
      <div className="top-actions">
        <button className="secondary settings-button" onClick={() => settingsDialog.current.showModal()}>
          <Settings size={18} /> Settings
        </button>
        <label className="search">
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

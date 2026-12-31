import React from "react";
import { Plus, X } from "lucide-react";
import { formatTime, team } from "../calendarData";

export default function AppointmentForm({ modal, setModal, form, setForm, dates, add }) {
  return (
    modal && (
      <div className="overlay" onClick={() => setModal(false)}>
        <form
          className="dialog"
          onClick={(e) => e.stopPropagation()}
          onSubmit={add}
        >
          <button
            type="button"
            className="close"
            onClick={() => setModal(false)}
            aria-label="Close"
          >
            <X />
          </button>
          <div className="eyebrow">MAKE SOME SPACE</div>
          <h2>New appointment</h2>
          <p className="modal-sub">
            Add an appointment to your team's calendar.
          </p>
          <label>
            Client name
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter client name"
            />
          </label>
          <label>
            Service
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
            >
              <option>Initial consultation</option>
              <option>Follow-up visit</option>
              <option>Wellness consultation</option>
            </select>
          </label>
          <label>
            Professional
            <select
              value={form.person}
              onChange={(e) => setForm({ ...form, person: e.target.value })}
            >
              {team.map((t, i) => (
                <option value={i} key={t.name}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
          <div className="form-row">
            <label>
              Day
              <select
                value={form.day}
                onChange={(e) => setForm({ ...form, day: e.target.value })}
              >
                {dates.map((d, i) => (
                  <option value={i} key={i}>
                    {d.toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "short",
                      day: "numeric",
                    })}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Time
              <select
                value={form.start}
                onChange={(e) => setForm({ ...form, start: e.target.value })}
              >
                {Array.from({ length: 16 }, (_, i) => (
                  <option value={8 + i / 2} key={i}>
                    {formatTime(8 + i / 2)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <button className="primary full" type="submit">
            <Plus size={17} /> Create appointment
          </button>
          <p className="mock-note">
            Changes are temporary and reset when you refresh.
          </p>
        </form>
      </div>
    )
  );
}

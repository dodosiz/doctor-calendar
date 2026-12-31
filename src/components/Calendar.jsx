import React from "react";
import { ChevronDown, ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import { dateKey, formatTime, team, weekdays } from "../calendarData";

export default function Calendar({ range, week, setWeek, filter, setFilter, dates, visible, setSelected }) {
  return (
    <section className="calendar-card">
      <div className="calendar-toolbar">
        <div className="date-controls">
          <h2>{range}</h2>
          <div className="arrows">
            <button
              onClick={() => setWeek(week - 1)}
              aria-label="Previous week"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={() => setWeek(week + 1)}
              aria-label="Next week"
            >
              <ChevronRight />
            </button>
          </div>
          <button className="today" onClick={() => setWeek(0)}>
            Demo week
          </button>
        </div>
        <div className="calendar-actions">
          <label className="select-wrap">
            <SlidersHorizontal size={15} />
            <select
              aria-label="Filter by professional"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>All team members</option>
              {team.map((t) => (
                <option key={t.name}>{t.name}</option>
              ))}
            </select>
            <ChevronDown size={14} />
          </label>
        </div>
      </div>
      <div className="calendar-scroll">
        <div className="calendar">
          <div className="calendar-head">
            <div className="timezone">GMT-4</div>
            {dates.map((d, i) => (
              <div
                className={"day-head " + (i === 2 ? "current" : "")}
                key={i}
              >
                <span>{weekdays[i]}</span>
                <strong>{d.getDate()}</strong>
              </div>
            ))}
          </div>
          <div className="grid-body">
            <div className="times">
              {Array.from({ length: 9 }, (_, i) => (
                <div key={i}>{formatTime(i + 8).replace(":00", "")}</div>
              ))}
            </div>
            <div className="days-grid">
              {weekdays.map((day, i) => (
                <div className="day-column" key={day}>
                  {visible
                    .filter((a) => a.date === dateKey(dates[i]))
                    .map((a) => (
                      <button
                        key={a.id}
                        onClick={() => setSelected(a)}
                        className={"appointment person-" + a.person}
                        style={{
                          top: `${(a.start - 8) * 112}px`,
                          height: `${a.duration * 112 - 5}px`,
                        }}
                      >
                        <span className="appointment-time">
                          {formatTime(a.start)} –{" "}
                          {formatTime(a.start + a.duration)}
                        </span>
                        <strong>{a.name}</strong>
                        <span>{a.service}</span>
                        <span className="appointment-person">
                          <i />
                          {team[a.person].name}
                        </span>
                      </button>
                    ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="calendar-footer">
        <span>
          <i /> Showing {visible.length} appointments
        </span>
        <span>Times shown in your local timezone</span>
      </div>
    </section>
  );
}

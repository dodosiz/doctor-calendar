import React from "react";
import { BriefcaseBusiness, CalendarDays, Check, MapPin, Users, X } from "lucide-react";
import { formatTime, team } from "../calendarData";

export default function AppointmentDetails({ selected, setSelected }) {
  return (
    selected && (
      <div className="overlay" onClick={() => setSelected(null)}>
        <div className="dialog detail" onClick={(e) => e.stopPropagation()}>
          <button
            className="close"
            onClick={() => setSelected(null)}
            aria-label="Close"
          >
            <X />
          </button>
          <div className="eyebrow">APPOINTMENT DETAILS</div>
          <h2>{selected.name}</h2>
          <span className="confirmed">
            <Check size={14} /> {selected.status}
          </span>
          <div className="detail-list">
            <p>
              <BriefcaseBusiness />{" "}
              <span>
                <small>SERVICE</small>
                {selected.service}
              </span>
            </p>
            <p>
              <CalendarDays />{" "}
              <span>
                <small>DATE & TIME</small>
                {new Date(`${selected.date}T12:00:00`).toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
                , {formatTime(selected.start)} –{" "}
                {formatTime(selected.start + selected.duration)}
              </span>
            </p>
            <p>
              <Users />{" "}
              <span>
                <small>PROFESSIONAL</small>
                {team[selected.person].name}
              </span>
            </p>
            <p>
              <MapPin />{" "}
              <span>
                <small>LOCATION</small>Wellspace Clinic
              </span>
            </p>
          </div>
          <button
            className="secondary full"
            onClick={() => setSelected(null)}
          >
            Close details
          </button>
        </div>
      </div>
    )
  );
}

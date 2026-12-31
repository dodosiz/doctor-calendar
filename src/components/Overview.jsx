import React from "react";
import { CalendarDays, Users } from "lucide-react";

export default function Overview({ weekAppointments }) {
  return (
    <div className="overview">
      <div>
        <span className="overview-icon">
          <CalendarDays size={18} />
        </span>
        <div>
          <small>THIS WEEK</small>
          <strong>{weekAppointments.length} appointments</strong>
        </div>
      </div>
      <div className="overview-divider" />
      <div>
        <span className="overview-icon green">
          <Users size={18} />
        </span>
        <div>
          <small>YOUR TEAM</small>
          <strong>3 professionals</strong>
        </div>
      </div>
      <div className="overview-note">
        <span className="status-dot" /> Your schedule is looking good
      </div>
    </div>
  );
}

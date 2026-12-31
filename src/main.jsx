import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  CalendarDays,
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  Settings,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  Bell,
  HelpCircle,
  SlidersHorizontal,
  Clock3,
  MapPin,
  X,
  Menu,
  Check,
} from "lucide-react";
import "./style.css";

const team = [
  { name: "Dr. Sarah Chen", initials: "SC", color: "#d9e8e4" },
  { name: "Dr. James Wilson", initials: "JW", color: "#e7e4f1" },
  { name: "Maya Patel", initials: "MP", color: "#f3e7dd" },
];
const seedAppointments = [
  {
    id: 1,
    day: 0,
    start: 9,
    duration: 1,
    name: "Olivia Rhye",
    service: "Initial consultation",
    person: 0,
    status: "Confirmed",
  },
  {
    id: 2,
    day: 0,
    start: 11,
    duration: 1.5,
    name: "Noah Williams",
    service: "Follow-up visit",
    person: 1,
    status: "Confirmed",
  },
  {
    id: 3,
    day: 0,
    start: 14,
    duration: 1,
    name: "Emma Thompson",
    service: "Wellness consultation",
    person: 2,
    status: "Confirmed",
  },
  {
    id: 4,
    day: 1,
    start: 8.5,
    duration: 1.5,
    name: "Sophia Martinez",
    service: "Initial consultation",
    person: 1,
    status: "Confirmed",
  },
  {
    id: 5,
    day: 1,
    start: 11,
    duration: 1,
    name: "Liam Anderson",
    service: "Follow-up visit",
    person: 0,
    status: "Confirmed",
  },
  {
    id: 6,
    day: 1,
    start: 13,
    duration: 1.5,
    name: "Ava Robinson",
    service: "Wellness consultation",
    person: 2,
    status: "Confirmed",
  },
  {
    id: 7,
    day: 2,
    start: 9,
    duration: 1,
    name: "Isabella Clark",
    service: "Follow-up visit",
    person: 2,
    status: "Confirmed",
  },
  {
    id: 8,
    day: 2,
    start: 10.5,
    duration: 1.5,
    name: "Mia Johnson",
    service: "Initial consultation",
    person: 0,
    status: "Confirmed",
  },
  {
    id: 9,
    day: 2,
    start: 14,
    duration: 1,
    name: "Ethan Brown",
    service: "Follow-up visit",
    person: 1,
    status: "Confirmed",
  },
  {
    id: 10,
    day: 3,
    start: 8.5,
    duration: 1,
    name: "Charlotte Davis",
    service: "Wellness consultation",
    person: 2,
    status: "Confirmed",
  },
  {
    id: 11,
    day: 3,
    start: 10,
    duration: 1.5,
    name: "Amelia Wilson",
    service: "Initial consultation",
    person: 1,
    status: "Confirmed",
  },
  {
    id: 12,
    day: 3,
    start: 13,
    duration: 1,
    name: "Lucas Taylor",
    service: "Follow-up visit",
    person: 0,
    status: "Confirmed",
  },
  {
    id: 13,
    day: 4,
    start: 9,
    duration: 1.5,
    name: "Harper Moore",
    service: "Initial consultation",
    person: 0,
    status: "Confirmed",
  },
  {
    id: 14,
    day: 4,
    start: 11.5,
    duration: 1,
    name: "Benjamin Lee",
    service: "Follow-up visit",
    person: 2,
    status: "Confirmed",
  },
  {
    id: 15,
    day: 4,
    start: 14,
    duration: 1.5,
    name: "Ella Garcia",
    service: "Wellness consultation",
    person: 1,
    status: "Confirmed",
  },
];
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const dateKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const initial = seedAppointments.map(({ day, ...appointment }) => ({
  ...appointment,
  date: dateKey(new Date(2026, 5, 8 + day)),
}));
const formatTime = (n) =>
  `${Math.floor(n) % 12 || 12}:${n % 1 ? "30" : "00"} ${n < 12 ? "AM" : "PM"}`;
function App() {
  const [appointments, setAppointments] = useState(initial),
    [selected, setSelected] = useState(null),
    [filter, setFilter] = useState("All team members"),
    [week, setWeek] = useState(0),
    [modal, setModal] = useState(false),
    [menu, setMenu] = useState(false),
    [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    service: "Initial consultation",
    person: "0",
    day: "0",
    start: "9",
  });
  const start = new Date(2026, 5, 8 + week * 7);
  const dates = weekdays.map((_, i) => new Date(2026, 5, 8 + week * 7 + i));
  const end = dates[4];
  const endMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear() ? "" : `${end.toLocaleDateString("en-US", { month: "short" })} `;
  const startYear = start.getFullYear() === end.getFullYear() ? "" : `, ${start.getFullYear()}`;
  const range = `${start.toLocaleDateString("en-US", { month: "long" })} ${start.getDate()}${startYear} – ${endMonth}${end.getDate()}, ${end.getFullYear()}`;
  const weekAppointments = appointments.filter((a) => dates.some((date) => dateKey(date) === a.date));
  const visible = weekAppointments.filter(
    (a) =>
      (filter === "All team members" || team[a.person].name === filter) &&
      `${a.name} ${a.service} ${team[a.person].name}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  function add(e) {
    e.preventDefault();
    const a = {
      ...form,
      id: Date.now(),
      person: Number(form.person),
      date: dateKey(dates[Number(form.day)]),
      start: Number(form.start),
      duration: 1,
      status: "Confirmed",
    };
    setAppointments([...appointments, a]);
    setModal(false);
    setForm({ ...form, name: "" });
    setSelected(a);
  }
  return (
    <div className="app">
      <aside className={menu ? "sidebar open" : "sidebar"}>
        <div className="brand">
          <div className="brand-icon">
            <Plus size={19} />
          </div>
          <span>
            daywell<span className="brand-dot">.</span>
          </span>
        </div>
        <div className="workspace">
          <div className="workspace-icon">W</div>
          <div>
            <strong>Wellspace Clinic</strong>
            <small>Workspace</small>
          </div>
          <ChevronDown size={16} />
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav>
          <button>
            <LayoutDashboard /> Overview
          </button>
          <button className="active">
            <CalendarDays /> Calendar <span className="active-dot" />
          </button>
          <button>
            <Users /> Clients
          </button>
          <button>
            <BriefcaseBusiness /> Services
          </button>
          <button>
            <Users /> Team
          </button>
        </nav>
        <div className="sidebar-bottom">
          <button>
            <Settings /> Settings
          </button>
          <button>
            <HelpCircle /> Help & support
          </button>
          <div className="profile">
            <div className="avatar profile-avatar">AM</div>
            <div>
              <strong>Alex Morgan</strong>
              <small>Practice admin</small>
            </div>
            <ChevronDown size={16} />
          </div>
        </div>
      </aside>
      <main>
        <header className="topbar">
          <button
            className="icon-button mobile-menu"
            onClick={() => setMenu(!menu)}
            aria-label="Toggle navigation"
          >
            <Menu />
          </button>
          <div className="breadcrumb">
            Workspace <span>/</span> <strong>Calendar</strong>
          </div>
          <div className="top-actions">
            <label className="search">
              <Search size={16} />
              <input
                aria-label="Search appointments"
                placeholder="Search appointments"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <kbd>? K</kbd>
            </label>
            <button
              className="icon-button notification"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <i />
            </button>
            <div className="avatar top-avatar">AM</div>
          </div>
        </header>
        <div className="content">
          <div className="heading">
            <div>
              <div className="eyebrow">YOUR SCHEDULE</div>
              <h1>Calendar</h1>
              <p>A little more organized, a lot more time for care.</p>
            </div>
            <button className="primary" onClick={() => setModal(true)}>
              <Plus size={17} /> New appointment
            </button>
          </div>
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
                <button className="view-button">
                  Week <ChevronDown size={14} />
                </button>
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
          <div className="footnote">
            Made for more meaningful days <span>?</span>
          </div>
        </div>
      </main>
      {selected && (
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
      )}
      {modal && (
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
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);

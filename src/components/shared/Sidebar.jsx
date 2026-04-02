import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import "./Sidebar.css";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "⬡" },
  { id: "transactions", label: "Transactions", icon: "≋" },
  { id: "insights", label: "Insights", icon: "◈" },
];

export default function Sidebar({ activePage, setActivePage }) {
  const { state, dispatch } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <button className="hamburger" onClick={() => setMobileOpen(true)} aria-label="Open menu">
        <span /><span /><span />
      </button>

      {mobileOpen && <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />}

      <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <span className="brand-icon">◈</span>
          <span className="brand-name">FinVue</span>
        </div>

        <div className="sidebar-role-block">
          <p className="role-label">Signed in as</p>
          <select
            className="role-select"
            value={state.role}
            onChange={(e) => dispatch({ type: "SET_ROLE", payload: e.target.value })}
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
          <span className={`role-badge ${state.role}`}>{state.role === "admin" ? "✦ Admin" : "◌ Viewer"}</span>
        </div>

        <nav className="sidebar-nav">
          {NAV.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? "active" : ""}`}
              onClick={() => { setActivePage(item.id); setMobileOpen(false); }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {activePage === item.id && <span className="nav-pip" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            className="dark-toggle"
            onClick={() => dispatch({ type: "TOGGLE_DARK" })}
            title={state.darkMode ? "Light mode" : "Dark mode"}
          >
            <span>{state.darkMode ? "☀" : "☾"}</span>
            <span>{state.darkMode ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </div>
      </aside>
    </>
  );
}

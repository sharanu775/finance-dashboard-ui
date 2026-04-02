import React from "react";
import { useApp } from "../../context/AppContext";
import { formatINR, formatDate } from "../../utils/helpers";
import { CATEGORY_COLORS } from "../../data/transactions";

export default function RecentTransactions({ onNavigate }) {
  const { state } = useApp();
  const recent = [...state.transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  return (
    <div className="card fade-in" style={{ animationDelay: "0.25s" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <p className="card-title" style={{ margin: 0 }}>Recent Transactions</p>
        <button
          className="btn btn-ghost"
          style={{ fontSize: 12, padding: "5px 12px" }}
          onClick={() => onNavigate("transactions")}
        >
          View all →
        </button>
      </div>
      {recent.length === 0 ? (
        <div className="empty-state"><p>No transactions yet</p></div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {recent.map((t) => (
            <div key={t.id} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "10px 8px",
              borderRadius: 8, transition: "background 0.15s"
            }}
              onMouseEnter={(e) => e.currentTarget.style.background = "var(--bg-card2)"}
              onMouseLeave={(e) => e.currentTarget.style.background = ""}
            >
              <span style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: (CATEGORY_COLORS[t.category] || "#888") + "22",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16
              }}>
                {t.type === "income" ? "↑" : "↓"}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.description}</p>
                <p style={{ fontSize: 11, color: "var(--text-muted)" }}>{t.category} · {formatDate(t.date)}</p>
              </div>
              <span style={{ fontSize: 13, fontFamily: "'DM Mono',monospace", fontWeight: 500, color: t.type === "income" ? "var(--green)" : "var(--red)", whiteSpace: "nowrap" }}>
                {t.type === "income" ? "+" : "-"}{formatINR(t.amount)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

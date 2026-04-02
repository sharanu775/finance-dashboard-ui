import React, { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useApp } from "../../context/AppContext";
import { groupByCategory, formatINR } from "../../utils/helpers";
import { CATEGORY_COLORS } from "../../data/transactions";

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 14px", boxShadow: "var(--shadow-md)" }}>
      <p style={{ fontSize: 13, fontWeight: 500, color: d.payload.fill }}>{d.name}</p>
      <p style={{ fontSize: 13, fontFamily: "'DM Mono', monospace", color: "var(--text-primary)" }}>{formatINR(d.value)}</p>
    </div>
  );
};

export default function SpendingBreakdown() {
  const { state } = useApp();
  const data = groupByCategory(state.transactions);
  const [active, setActive] = useState(null);

  if (!data.length) return <div className="card"><div className="empty-state"><p>No expense data</p></div></div>;

  const total = data.reduce((s, d) => s + d.amount, 0);

  return (
    <div className="card fade-in" style={{ animationDelay: "0.2s" }}>
      <p className="card-title">Spending Breakdown</p>
      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ flex: "0 0 160px" }}>
          <ResponsiveContainer width={160} height={160}>
            <PieChart>
              <Pie
                data={data}
                dataKey="amount"
                nameKey="category"
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={2}
                onMouseEnter={(_, i) => setActive(i)}
                onMouseLeave={() => setActive(null)}
              >
                {data.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={CATEGORY_COLORS[entry.category] || "#888"}
                    opacity={active === null || active === i ? 1 : 0.4}
                    stroke="none"
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div style={{ flex: 1, minWidth: 160 }}>
          {data.slice(0, 7).map((d, i) => (
            <div
              key={i}
              style={{
                display: "flex", alignItems: "center", gap: 8, padding: "5px 0",
                opacity: active === null || active === i ? 1 : 0.4, cursor: "default",
                transition: "opacity 0.15s"
              }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: CATEGORY_COLORS[d.category] || "#888", flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: 12, color: "var(--text-secondary)" }}>{d.category}</span>
              <span style={{ fontSize: 12, fontFamily: "'DM Mono',monospace", color: "var(--text-primary)", fontWeight: 500 }}>
                {Math.round((d.amount / total) * 100)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

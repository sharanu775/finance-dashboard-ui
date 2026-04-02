import React from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useApp } from "../../context/AppContext";
import { groupByMonth, formatINR } from "../../utils/helpers";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px 16px", boxShadow: "var(--shadow-md)" }}>
      <p style={{ fontFamily: "'Fraunces', serif", fontSize: 13, color: "var(--text-secondary)", marginBottom: 8 }}>{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ fontSize: 13, color: p.color, fontFamily: "'DM Mono', monospace" }}>
          {p.name}: {formatINR(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function BalanceChart() {
  const { state } = useApp();
  const data = groupByMonth(state.transactions);

  if (!data.length) return <div className="card"><p className="empty-state">No data to show</p></div>;

  return (
    <div className="card fade-in" style={{ animationDelay: "0.15s" }}>
      <p className="card-title">Income vs Expenses — Monthly</p>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4ade80" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#4ade80" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f87171" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#f87171" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="label" tick={{ fontSize: 12, fill: "var(--text-muted)", fontFamily: "DM Sans" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: "var(--text-muted)", fontFamily: "DM Mono" }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 12, fontFamily: "DM Sans", paddingTop: 8 }} />
          <Area type="monotone" dataKey="income" name="Income" stroke="#4ade80" strokeWidth={2} fill="url(#incGrad)" dot={{ r: 4, fill: "#4ade80", strokeWidth: 0 }} />
          <Area type="monotone" dataKey="expense" name="Expenses" stroke="#f87171" strokeWidth={2} fill="url(#expGrad)" dot={{ r: 4, fill: "#f87171", strokeWidth: 0 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

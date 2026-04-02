import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { useApp } from "../../context/AppContext";
import { groupByMonth, groupByCategory, formatINR } from "../../utils/helpers";
import { CATEGORY_COLORS } from "../../data/transactions";
import "./InsightsPage.css";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 14px" }}>
      <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ fontSize: 13, color: p.fill || p.color, fontFamily: "'DM Mono',monospace" }}>
          {p.name}: {formatINR(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function InsightsPage() {
  const { state } = useApp();
  const { transactions } = state;

  const monthly = groupByMonth(transactions);
  const byCategory = groupByCategory(transactions);

  const topCategory = byCategory[0];
  const totalExpense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const totalIncome = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1) : 0;
  const avgMonthlyExpense = monthly.length > 0 ? Math.round(monthly.reduce((s, m) => s + m.expense, 0) / monthly.length) : 0;

  const lastTwo = monthly.slice(-2);
  const monthChange = lastTwo.length === 2 ? lastTwo[1].expense - lastTwo[0].expense : null;

  const insights = [
    { label: "Top Spending Category", value: topCategory ? topCategory.category : "—", sub: topCategory ? formatINR(topCategory.amount) + " total" : "", color: topCategory ? CATEGORY_COLORS[topCategory.category] : "var(--accent)" },
    { label: "Savings Rate", value: savingsRate + "%", sub: savingsRate >= 20 ? "✦ Healthy saving" : "Below 20% target", color: savingsRate >= 20 ? "var(--green)" : "var(--amber)" },
    { label: "Avg Monthly Spend", value: formatINR(avgMonthlyExpense), sub: "over " + monthly.length + " months", color: "var(--accent-soft)" },
    { label: "Month-over-Month", value: monthChange !== null ? (monthChange >= 0 ? "+" : "") + formatINR(monthChange) : "—", sub: lastTwo.length === 2 ? `${lastTwo[0].label} → ${lastTwo[1].label}` : "not enough data", color: monthChange !== null && monthChange < 0 ? "var(--green)" : "var(--red)" },
  ];

  return (
    <div className="page">
      <h1 className="page-title">Insights</h1>
      <p className="page-subtitle">Patterns and observations from your financial data</p>

      <div className="grid-4" style={{ marginBottom: 20 }}>
        {insights.map((ins, i) => (
          <div className="card insight-card fade-in" key={i} style={{ animationDelay: `${i * 0.08}s`, "--ins-color": ins.color }}>
            <p className="ins-label">{ins.label}</p>
            <p className="ins-value">{ins.value}</p>
            <p className="ins-sub">{ins.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card fade-in" style={{ animationDelay: "0.2s" }}>
          <p className="card-title">Monthly Comparison</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthly} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "var(--text-muted)", fontFamily: "DM Mono" }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="income" name="Income" fill="#4ade80" radius={[4, 4, 0, 0]} maxBarSize={28} />
              <Bar dataKey="expense" name="Expenses" fill="#f87171" radius={[4, 4, 0, 0]} maxBarSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card fade-in" style={{ animationDelay: "0.25s" }}>
          <p className="card-title">Top Spending Categories</p>
          <div className="category-bars">
            {byCategory.slice(0, 7).map((d) => {
              const pct = totalExpense > 0 ? (d.amount / totalExpense) * 100 : 0;
              const color = CATEGORY_COLORS[d.category] || "#888";
              return (
                <div key={d.category} className="cat-bar-row">
                  <span className="cat-bar-label">{d.category}</span>
                  <div className="cat-bar-track">
                    <div className="cat-bar-fill" style={{ width: pct + "%", background: color }} />
                  </div>
                  <span className="cat-bar-amount">{formatINR(d.amount)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="card fade-in" style={{ animationDelay: "0.3s" }}>
        <p className="card-title">Observations</p>
        <div className="observations">
          {byCategory.length === 0 ? <p style={{ color: "var(--text-muted)" }}>No data to analyze.</p> : (
            <>
              <div className="obs-item">
                <span className="obs-dot" style={{ background: "var(--green)" }} />
                <p>Your savings rate is <strong>{savingsRate}%</strong>. {savingsRate >= 20 ? "Great job — you're saving above the recommended 20%." : "Try to push above 20% by reducing discretionary spending."}</p>
              </div>
              {topCategory && (
                <div className="obs-item">
                  <span className="obs-dot" style={{ background: CATEGORY_COLORS[topCategory.category] || "var(--accent)" }} />
                  <p><strong>{topCategory.category}</strong> is your biggest expense at {formatINR(topCategory.amount)} — {totalExpense > 0 ? Math.round((topCategory.amount / totalExpense) * 100) : 0}% of total expenses.</p>
                </div>
              )}
              {monthChange !== null && (
                <div className="obs-item">
                  <span className="obs-dot" style={{ background: monthChange < 0 ? "var(--green)" : "var(--red)" }} />
                  <p>Expenses {monthChange < 0 ? "decreased" : "increased"} by {formatINR(Math.abs(monthChange))} from {lastTwo[0].label} to {lastTwo[1].label}.</p>
                </div>
              )}
              <div className="obs-item">
                <span className="obs-dot" style={{ background: "var(--accent-soft)" }} />
                <p>You're averaging <strong>{formatINR(avgMonthlyExpense)}</strong> in monthly expenses across {monthly.length} recorded months.</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

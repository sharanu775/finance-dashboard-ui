import React from "react";
import { useApp } from "../../context/AppContext";
import { formatINR } from "../../utils/helpers";
import "./SummaryCards.css";

export default function SummaryCards() {
  const { state } = useApp();
  const txns = state.transactions;

  const income = txns.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = txns.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;
  const savings = income > 0 ? Math.round(((income - expense) / income) * 100) : 0;

  const cards = [
    { label: "Net Balance", value: formatINR(balance), sub: "All time", tone: balance >= 0 ? "positive" : "negative", icon: "◈" },
    { label: "Total Income", value: formatINR(income), sub: `${txns.filter((t) => t.type === "income").length} entries`, tone: "income", icon: "↑" },
    { label: "Total Expenses", value: formatINR(expense), sub: `${txns.filter((t) => t.type === "expense").length} entries`, tone: "expense", icon: "↓" },
    { label: "Savings Rate", value: `${savings}%`, sub: "of income saved", tone: savings >= 20 ? "positive" : "neutral", icon: "%" },
  ];

  return (
    <div className="summary-grid fade-in">
      {cards.map((c, i) => (
        <div className={`summary-card ${c.tone}`} key={i} style={{ animationDelay: `${i * 0.07}s` }}>
          <div className="sc-top">
            <span className="sc-label">{c.label}</span>
            <span className="sc-icon">{c.icon}</span>
          </div>
          <div className="sc-value">{c.value}</div>
          <div className="sc-sub">{c.sub}</div>
        </div>
      ))}
    </div>
  );
}

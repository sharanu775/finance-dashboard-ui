import React from "react";
import SummaryCards from "../dashboard/SummaryCards";
import BalanceChart from "../dashboard/BalanceChart";
import SpendingBreakdown from "../dashboard/SpendingBreakdown";
import RecentTransactions from "../dashboard/RecentTransactions";
import { useApp } from "../../context/AppContext";

export default function DashboardPage({ onNavigate }) {
  const { state } = useApp();
  const now = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="page">
      <h1 className="page-title">Good morning ✦</h1>
      <p className="page-subtitle">{now} · {state.role === "admin" ? "Admin view — full access" : "Viewer mode — read only"}</p>

      <SummaryCards />

      <div className="grid-2" style={{ marginBottom: 16 }}>
        <BalanceChart />
        <SpendingBreakdown />
      </div>

      <RecentTransactions onNavigate={onNavigate} />
    </div>
  );
}

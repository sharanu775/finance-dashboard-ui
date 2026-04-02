import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { filterTransactions, sortTransactions, formatINR, formatDate } from "../../utils/helpers";
import { CATEGORIES, CATEGORY_COLORS } from "../../data/transactions";
import TransactionForm from "./TransactionForm";
import "./TransactionsPage.css";

export default function TransactionsPage() {
  const { state, dispatch } = useApp();
  const { transactions, filters, sortBy, role } = state;
  const isAdmin = role === "admin";

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [page, setPage] = useState(1);
  const PER_PAGE = 12;

  const filtered = filterTransactions(transactions, filters);
  const sorted = sortTransactions(filtered, sortBy);
  const totalPages = Math.ceil(sorted.length / PER_PAGE);
  const paginated = sorted.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const setFilter = (update) => { dispatch({ type: "SET_FILTER", payload: update }); setPage(1); };
  const toggleSort = (field) => {
    dispatch({ type: "SET_SORT", payload: { field, dir: sortBy.field === field && sortBy.dir === "asc" ? "desc" : "asc" } });
  };

  const sortIcon = (field) => {
    if (sortBy.field !== field) return <span style={{ opacity: 0.3 }}>↕</span>;
    return sortBy.dir === "asc" ? "↑" : "↓";
  };

  const handleDelete = (id) => {
    dispatch({ type: "DELETE_TRANSACTION", payload: id });
    setConfirmDelete(null);
  };

  return (
    <div className="page">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">{filtered.length} records · {isAdmin ? "Admin — can edit & add" : "Viewer — read only"}</p>
        </div>
        {isAdmin && (
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-ghost" onClick={() => dispatch({ type: "EXPORT_CSV" })}>↓ Export CSV</button>
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>+ Add</button>
          </div>
        )}
      </div>

      <div className="filters-bar card">
        <input
          className="input filter-search"
          placeholder="Search transactions..."
          value={filters.search}
          onChange={(e) => setFilter({ search: e.target.value })}
        />
        <select className="input select filter-select" value={filters.type} onChange={(e) => setFilter({ type: e.target.value })}>
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select className="input select filter-select" value={filters.category} onChange={(e) => setFilter({ category: e.target.value })}>
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input className="input filter-date" type="date" value={filters.dateFrom} onChange={(e) => setFilter({ dateFrom: e.target.value })} title="From date" />
        <input className="input filter-date" type="date" value={filters.dateTo} onChange={(e) => setFilter({ dateTo: e.target.value })} title="To date" />
        <button className="btn btn-ghost" style={{ fontSize: 12 }} onClick={() => { dispatch({ type: "RESET_FILTERS" }); setPage(1); }}>Reset</button>
      </div>

      {paginated.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <p>No transactions match your filters</p>
          </div>
        </div>
      ) : (
        <div className="card txn-table-wrap">
          <table className="txn-table">
            <thead>
              <tr>
                <th onClick={() => toggleSort("date")} className="sortable">Date {sortIcon("date")}</th>
                <th onClick={() => toggleSort("description")} className="sortable">Description {sortIcon("description")}</th>
                <th>Category</th>
                <th>Type</th>
                <th onClick={() => toggleSort("amount")} className="sortable" style={{ textAlign: "right" }}>Amount {sortIcon("amount")}</th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {paginated.map((t) => (
                <tr key={t.id} className="txn-row slide-in">
                  <td className="mono" style={{ color: "var(--text-muted)", fontSize: 13 }}>{formatDate(t.date)}</td>
                  <td style={{ fontWeight: 500 }}>{t.description}</td>
                  <td>
                    <span className="cat-chip" style={{ "--cat-color": CATEGORY_COLORS[t.category] || "#888" }}>
                      {t.category}
                    </span>
                  </td>
                  <td>
                    <span className={`badge badge-${t.type}`}>{t.type}</span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <span className={t.type === "income" ? "amount-positive" : "amount-negative"} style={{ fontSize: 13 }}>
                      {t.type === "income" ? "+" : "-"}{formatINR(t.amount)}
                    </span>
                  </td>
                  {isAdmin && (
                    <td>
                      <div style={{ display: "flex", gap: 4 }}>
                        <button className="icon-btn" title="Edit" onClick={() => setEditing(t)}>✎</button>
                        <button className="icon-btn danger" title="Delete" onClick={() => setConfirmDelete(t.id)}>⌫</button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button className="btn btn-ghost" disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
          <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>Page {page} of {totalPages}</span>
          <button className="btn btn-ghost" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next →</button>
        </div>
      )}

      {showForm && <TransactionForm onClose={() => setShowForm(false)} />}
      {editing && <TransactionForm existing={editing} onClose={() => setEditing(null)} />}

      {confirmDelete && (
        <div className="modal-backdrop" onClick={() => setConfirmDelete(null)}>
          <div className="modal-box" style={{ maxWidth: 360 }} onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title" style={{ marginBottom: 12 }}>Delete transaction?</h2>
            <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 20 }}>This cannot be undone.</p>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
              <button className="btn btn-ghost" onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={() => handleDelete(confirmDelete)}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

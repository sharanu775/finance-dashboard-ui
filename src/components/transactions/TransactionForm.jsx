import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { CATEGORIES } from "../../data/transactions";
import "./TransactionForm.css";

const empty = { description: "", amount: "", date: "", category: CATEGORIES[0], type: "expense" };

export default function TransactionForm({ existing, onClose }) {
  const { dispatch } = useApp();
  const [form, setForm] = useState(existing || empty);
  const [error, setError] = useState("");

  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.description.trim()) return setError("Description is required.");
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) return setError("Enter a valid amount.");
    if (!form.date) return setError("Date is required.");
    setError("");
    const payload = { ...form, amount: Number(form.amount) };
    if (existing) dispatch({ type: "EDIT_TRANSACTION", payload });
    else dispatch({ type: "ADD_TRANSACTION", payload });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box slide-in">
        <div className="modal-header">
          <h2 className="modal-title">{existing ? "Edit Transaction" : "New Transaction"}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="form-grid">
          <div className="form-field full">
            <label>Description</label>
            <input className="input" placeholder="e.g. Zepto Groceries" value={form.description} onChange={(e) => set("description", e.target.value)} />
          </div>
          <div className="form-field">
            <label>Amount (₹)</label>
            <input className="input" type="number" placeholder="0" min="1" value={form.amount} onChange={(e) => set("amount", e.target.value)} />
          </div>
          <div className="form-field">
            <label>Date</label>
            <input className="input" type="date" value={form.date} onChange={(e) => set("date", e.target.value)} />
          </div>
          <div className="form-field">
            <label>Category</label>
            <select className="input select" value={form.category} onChange={(e) => set("category", e.target.value)}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-field">
            <label>Type</label>
            <select className="input select" value={form.type} onChange={(e) => set("type", e.target.value)}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            {existing ? "Save Changes" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}

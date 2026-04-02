import React, { createContext, useContext, useReducer, useEffect } from "react";
import { initialTransactions, generateId } from "../data/transactions";

const AppContext = createContext(null);

const STORAGE_KEY = "finvue_state";

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return null;
}

const defaultState = {
  transactions: initialTransactions,
  role: "viewer",
  filters: { type: "all", category: "all", search: "", dateFrom: "", dateTo: "" },
  sortBy: { field: "date", dir: "desc" },
  darkMode: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_ROLE":
      return { ...state, role: action.payload };
    case "SET_FILTER":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "RESET_FILTERS":
      return { ...state, filters: defaultState.filters };
    case "SET_SORT":
      return { ...state, sortBy: action.payload };
    case "ADD_TRANSACTION":
      return { ...state, transactions: [{ ...action.payload, id: generateId() }, ...state.transactions] };
    case "EDIT_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((t) => (t.id === action.payload.id ? action.payload : t)),
      };
    case "DELETE_TRANSACTION":
      return { ...state, transactions: state.transactions.filter((t) => t.id !== action.payload) };
    case "TOGGLE_DARK":
      return { ...state, darkMode: !state.darkMode };
    case "EXPORT_CSV": {
      const rows = [
        ["Date", "Description", "Category", "Type", "Amount"],
        ...state.transactions.map((t) => [t.date, t.description, t.category, t.type, t.amount]),
      ];
      const csv = rows.map((r) => r.join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "transactions.csv";
      a.click();
      URL.revokeObjectURL(url);
      return state;
    }
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const saved = loadState();
  const [state, dispatch] = useReducer(reducer, saved || defaultState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", state.darkMode ? "dark" : "light");
  }, [state.darkMode]);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
}

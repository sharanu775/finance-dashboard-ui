# FinVue — Finance Dashboard

A clean, interactive personal finance dashboard built with React + Vite. Submitted for the Zorvyn Frontend Developer Intern assignment.

---

## Live Preview

Run locally with the steps below, or deploy to [Vercel](https://vercel.com) / [Netlify](https://netlify.com) in one click (zero config needed with Vite).

---

## Setup Instructions

### Prerequisites
- Node.js v18 or higher
- npm v9 or higher

### Steps

```bash
# 1. Clone or unzip the project
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview   # preview production build locally
```

---

## Project Structure

```
finance-dashboard/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                  # App entry point
    ├── App.jsx                   # Root component + page routing
    ├── index.css                 # Global styles, CSS variables, theme
    ├── context/
    │   └── AppContext.jsx        # Global state (useReducer + Context API)
    ├── data/
    │   └── transactions.js       # Mock transaction data + category config
    ├── utils/
    │   └── helpers.js            # Formatting, filtering, sorting, grouping
    └── components/
        ├── shared/
        │   ├── Sidebar.jsx       # Navigation sidebar + role switcher
        │   └── Sidebar.css
        ├── dashboard/
        │   ├── DashboardPage.jsx     # Dashboard layout
        │   ├── SummaryCards.jsx      # Balance / income / expense / savings KPIs
        │   ├── SummaryCards.css
        │   ├── BalanceChart.jsx      # Area chart — income vs expenses by month
        │   ├── SpendingBreakdown.jsx # Donut chart — expenses by category
        │   └── RecentTransactions.jsx
        ├── transactions/
        │   ├── TransactionsPage.jsx  # Table with filter / sort / search / pagination
        │   ├── TransactionsPage.css
        │   ├── TransactionForm.jsx   # Add / edit modal (admin only)
        │   └── TransactionForm.css
        └── insights/
            ├── InsightsPage.jsx      # Insights, bar chart, category bars, observations
            └── InsightsPage.css
```

---

## Features

### 1. Dashboard Overview
- **4 Summary KPIs**: Net Balance, Total Income, Total Expenses, Savings Rate
- **Area Chart**: Monthly income vs expenses trend (Recharts)
- **Donut Chart**: Spending breakdown by category with interactive hover
- **Recent Transactions**: Quick list of the 6 latest entries

### 2. Transactions Section
- Full **paginated table** (12 rows per page)
- **Search** by description or category
- **Filter** by type (income / expense) and category
- **Date range** filtering (from / to)
- **Sort** by date, description, or amount (asc / desc toggle)
- **Export to CSV** (admin only)
- **Reset filters** button

### 3. Role-Based UI (RBAC)
Switch roles from the sidebar dropdown:

| Feature | Viewer | Admin |
|---|---|---|
| View dashboard | ✓ | ✓ |
| View transactions | ✓ | ✓ |
| View insights | ✓ | ✓ |
| Add transaction | ✗ | ✓ |
| Edit transaction | ✗ | ✓ |
| Delete transaction | ✗ | ✓ |
| Export CSV | ✗ | ✓ |

### 4. Insights Section
- **Top spending category** with percentage
- **Savings rate** with health indicator
- **Average monthly spend** across recorded months
- **Month-over-month change** in expenses
- **Horizontal bar chart** for category distribution
- **Grouped bar chart** for monthly income vs expense comparison
- **Auto-generated observations** based on actual data

### 5. State Management
- Single `useReducer` + React Context API (`AppContext`)
- State includes: transactions, filters, sort config, role, dark mode
- **Persisted to `localStorage`** — data survives page refresh

### 6. UI/UX
- **Dark mode** toggle (persisted)
- **Responsive layout** — mobile hamburger menu, fluid grids
- **Empty states** for all data-dependent views
- **Confirm dialog** before delete
- **Keyboard support** — Escape closes modals
- **Animated entries** with staggered fade-in
- Custom typography: Fraunces (serif display) + DM Sans (body) + DM Mono (numbers)

---

## Design Approach

The aesthetic direction is **refined financial editorial** — inspired by Bloomberg and financial reporting tools rather than typical SaaS dashboards.

Key choices:
- **Fraunces** (optical-size serif) for headings: gives a premium, editorial feel unusual in finance apps
- **DM Mono** for all monetary values: makes numbers scannable and aligned
- **Warm off-white background** (`#f4f2ed`) avoids the cold sterility of pure white
- Dark sidebar with deep navy (`#1a1a2e`) separates navigation from content
- Category colors are semantically assigned per category, not rainbow-cycled
- 3px colored top-border on cards as a minimal accent rather than heavy color fills

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool + dev server |
| Recharts | Charts (AreaChart, BarChart, PieChart) |
| Context API + useReducer | Global state management |
| localStorage | Data persistence |
| CSS Variables | Theming + dark mode |
| Google Fonts | Typography (Fraunces, DM Sans, DM Mono) |

No UI component library used — all components hand-crafted.

---

## Assumptions Made

- All monetary values are in Indian Rupees (₹)
- Mock data covers Jan–Mar 2026 with realistic Indian expense categories
- Role switching is frontend-only (no auth backend)
- "Investment" category transactions are treated as expenses (money leaving account)
- Savings rate = (income − expense) / income × 100

---

## Optional Enhancements Implemented

- ✅ Dark mode (persisted)
- ✅ Data persistence (localStorage)
- ✅ Export functionality (CSV)
- ✅ Animations and transitions

---

## Screenshots

> Run `npm run dev` to see the live dashboard.

---

*Built by Sharanu Mahagonkar · Zorvyn Frontend Intern Assignment · April 2026*

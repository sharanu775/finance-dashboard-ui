export const CATEGORIES = [
  "Food & Dining",
  "Shopping",
  "Transport",
  "Entertainment",
  "Health",
  "Utilities",
  "Salary",
  "Freelance",
  "Investment",
  "Rent",
];

export const CATEGORY_COLORS = {
  "Food & Dining": "#e05c5c",
  Shopping: "#e09a3c",
  Transport: "#5c9be0",
  Entertainment: "#9b5ce0",
  Health: "#5ce08a",
  Utilities: "#e0c45c",
  Salary: "#3cd4e0",
  Freelance: "#3c7ee0",
  Investment: "#5ce0b8",
  Rent: "#e05c9b",
};

let idCounter = 1;
const mkId = () => `txn_${idCounter++}`;

export const initialTransactions = [
  // January
  { id: mkId(), date: "2026-01-02", description: "Monthly Salary", amount: 85000, category: "Salary", type: "income" },
  { id: mkId(), date: "2026-01-03", description: "Apartment Rent", amount: 22000, category: "Rent", type: "expense" },
  { id: mkId(), date: "2026-01-05", description: "Zepto Groceries", amount: 3200, category: "Food & Dining", type: "expense" },
  { id: mkId(), date: "2026-01-07", description: "Ola Ride", amount: 480, category: "Transport", type: "expense" },
  { id: mkId(), date: "2026-01-08", description: "Amazon Shopping", amount: 5400, category: "Shopping", type: "expense" },
  { id: mkId(), date: "2026-01-10", description: "Netflix Subscription", amount: 649, category: "Entertainment", type: "expense" },
  { id: mkId(), date: "2026-01-12", description: "Apollo Pharmacy", amount: 1200, category: "Health", type: "expense" },
  { id: mkId(), date: "2026-01-15", description: "Freelance Project", amount: 18000, category: "Freelance", type: "income" },
  { id: mkId(), date: "2026-01-18", description: "Swiggy Order", amount: 860, category: "Food & Dining", type: "expense" },
  { id: mkId(), date: "2026-01-20", description: "Electricity Bill", amount: 1850, category: "Utilities", type: "expense" },
  { id: mkId(), date: "2026-01-22", description: "Gym Membership", amount: 2500, category: "Health", type: "expense" },
  { id: mkId(), date: "2026-01-25", description: "SIP Investment", amount: 10000, category: "Investment", type: "expense" },
  { id: mkId(), date: "2026-01-28", description: "Restaurant Dinner", amount: 2100, category: "Food & Dining", type: "expense" },
  // February
  { id: mkId(), date: "2026-02-01", description: "Monthly Salary", amount: 85000, category: "Salary", type: "income" },
  { id: mkId(), date: "2026-02-03", description: "Apartment Rent", amount: 22000, category: "Rent", type: "expense" },
  { id: mkId(), date: "2026-02-05", description: "BigBasket Order", amount: 4100, category: "Food & Dining", type: "expense" },
  { id: mkId(), date: "2026-02-07", description: "Metro Card Recharge", amount: 500, category: "Transport", type: "expense" },
  { id: mkId(), date: "2026-02-10", description: "Myntra Sale", amount: 7800, category: "Shopping", type: "expense" },
  { id: mkId(), date: "2026-02-12", description: "Freelance Design", amount: 22000, category: "Freelance", type: "income" },
  { id: mkId(), date: "2026-02-14", description: "Valentine Dinner", amount: 3500, category: "Food & Dining", type: "expense" },
  { id: mkId(), date: "2026-02-18", description: "Spotify + YouTube", amount: 299, category: "Entertainment", type: "expense" },
  { id: mkId(), date: "2026-02-20", description: "Internet Bill", amount: 999, category: "Utilities", type: "expense" },
  { id: mkId(), date: "2026-02-22", description: "Doctor Visit", amount: 800, category: "Health", type: "expense" },
  { id: mkId(), date: "2026-02-25", description: "SIP Investment", amount: 10000, category: "Investment", type: "expense" },
  { id: mkId(), date: "2026-02-27", description: "Intraday Trading", amount: 4500, category: "Investment", type: "income" },
  // March
  { id: mkId(), date: "2026-03-01", description: "Monthly Salary", amount: 85000, category: "Salary", type: "income" },
  { id: mkId(), date: "2026-03-03", description: "Apartment Rent", amount: 22000, category: "Rent", type: "expense" },
  { id: mkId(), date: "2026-03-05", description: "Zepto Groceries", amount: 2900, category: "Food & Dining", type: "expense" },
  { id: mkId(), date: "2026-03-08", description: "Rapido Bike", amount: 320, category: "Transport", type: "expense" },
  { id: mkId(), date: "2026-03-10", description: "Flipkart Electronics", amount: 12000, category: "Shopping", type: "expense" },
  { id: mkId(), date: "2026-03-12", description: "Freelance Dev Work", amount: 30000, category: "Freelance", type: "income" },
  { id: mkId(), date: "2026-03-15", description: "Movie Outing", amount: 1200, category: "Entertainment", type: "expense" },
  { id: mkId(), date: "2026-03-18", description: "Water + Gas Bill", amount: 650, category: "Utilities", type: "expense" },
  { id: mkId(), date: "2026-03-20", description: "Medicines", amount: 560, category: "Health", type: "expense" },
  { id: mkId(), date: "2026-03-22", description: "Swiggy Instamart", amount: 1100, category: "Food & Dining", type: "expense" },
  { id: mkId(), date: "2026-03-25", description: "SIP Investment", amount: 10000, category: "Investment", type: "expense" },
  { id: mkId(), date: "2026-03-28", description: "Dividend Income", amount: 2200, category: "Investment", type: "income" },
  { id: mkId(), date: "2026-03-30", description: "Friends Outing", amount: 1800, category: "Entertainment", type: "expense" },
];

export const generateId = () => `txn_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

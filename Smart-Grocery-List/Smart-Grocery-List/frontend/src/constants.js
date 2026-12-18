// Categories shown in the form dropdown. Each one has a colour used for its label in the table.
export const CATEGORIES = [
  { name: "Fruits & Vegetables", color: "#2e7d4f" },
  { name: "Dairy & Eggs", color: "#3d7ea6" },
  { name: "Bakery", color: "#b8741a" },
  { name: "Grains & Staples", color: "#8a6d3b" },
  { name: "Meat & Fish", color: "#b5443a" },
  { name: "Snacks", color: "#c0567a" },
  { name: "Beverages", color: "#5b5fc7" },
  { name: "Household", color: "#4f7f86" },
  { name: "Personal Care", color: "#8559a5" },
  { name: "Other", color: "#6b756e" },
];

export const categoryColor = (name) =>
  (CATEGORIES.find((c) => c.name === name) || { color: "#6b756e" }).color;

// Formats a number as Indian Rupees, e.g. 1250 -> ₹1,250.00
export const formatMoney = (amount) =>
  "₹" + Number(amount).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

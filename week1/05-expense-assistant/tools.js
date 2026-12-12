// Assignment 05 - business functions (plain JavaScript maths) + four custom tools
import { tool } from "langchain";
import * as z from "zod";
import { logTool } from "../common/llm.js";

// Starter data (INR, one simulated month)
export const expenses = [
  { id: 1, category: "food", amount: 450 },
  { id: 2, category: "travel", amount: 1200 },
  { id: 3, category: "shopping", amount: 2500 },
  { id: 4, category: "food", amount: 800 },
  { id: 5, category: "entertainment", amount: 1500 },
  { id: 6, category: "travel", amount: 600 },
  { id: 7, category: "food", amount: 950 },
  { id: 8, category: "shopping", amount: 3000 },
  { id: 9, category: "utilities", amount: 1800 },
  { id: 10, category: "entertainment", amount: 700 },
];
export const monthlyBudget = 20000;

// ---------- business functions (no AI here, same input = same output) ----------

export function getTotalExpenses() {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  return { currency: "INR", totalSpent: total };
}

export function getCategoryExpenses(category) {
  const clean = String(category).trim().toLowerCase();
  const items = expenses.filter((e) => e.category === clean);
  if (items.length === 0) {
    const known = [...new Set(expenses.map((e) => e.category))];
    return { found: false, category: clean, message: "No expenses recorded in this category.", knownCategories: known };
  }
  const total = items.reduce((sum, e) => sum + e.amount, 0);
  return { found: true, currency: "INR", category: clean, totalSpent: total, transactions: items.length };
}

export function getExpenseBreakdown() {
  // group by category = add up the amounts (not count the records)
  const totals = {};
  for (const e of expenses) {
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  }
  const breakdown = Object.entries(totals)
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total); // highest first
  return { currency: "INR", breakdown, highestCategory: breakdown[0]?.category ?? null };
}

export function getBudgetStatus(proposedAmount) {
  // Gemini does not accept min/max rules in tool schemas, so the amount is checked here
  if (proposedAmount !== undefined && (!Number.isFinite(proposedAmount) || proposedAmount <= 0)) {
    return { error: "proposedAmount must be a positive number" };
  }
  const { totalSpent } = getTotalExpenses();
  const remaining = monthlyBudget - totalSpent;
  const status = { currency: "INR", monthlyBudget, totalSpent, remainingBudget: remaining };

  // optional extra: check if a new purchase fits (maths done here, not by the AI)
  if (proposedAmount !== undefined) {
    const after = remaining - proposedAmount;
    status.proposedAmount = proposedAmount;
    status.fitsInBudget = after >= 0;
    status.remainingAfterPurchase = after;
    if (after < 0) status.exceedsBudgetBy = Math.abs(after);
  }
  return status;
}

// ---------- tools ----------

export const totalExpensesTool = tool(
  async () => {
    logTool("get_total_expenses", {});
    return JSON.stringify(getTotalExpenses());
  },
  {
    name: "get_total_expenses",
    description: "Returns the total amount spent this month in INR.",
    schema: z.object({}),
  }
);

export const categoryExpensesTool = tool(
  async ({ category }) => {
    logTool("get_category_expenses", { category });
    return JSON.stringify(getCategoryExpenses(category));
  },
  {
    name: "get_category_expenses",
    description: "Returns how much was spent in ONE category (e.g. food, travel), or found=false if there are no records.",
    schema: z.object({
      category: z.string().min(1).describe("Expense category name, e.g. food, travel, shopping, entertainment, utilities"),
    }),
  }
);

export const breakdownTool = tool(
  async () => {
    logTool("get_expense_breakdown", {});
    return JSON.stringify(getExpenseBreakdown());
  },
  {
    name: "get_expense_breakdown",
    description: "Returns spending grouped by category, sorted highest first. Use it to find the top category or give saving tips.",
    schema: z.object({}),
  }
);

export const budgetStatusTool = tool(
  async ({ proposedAmount }) => {
    logTool("get_budget_status", { proposedAmount });
    return JSON.stringify(getBudgetStatus(proposedAmount));
  },
  {
    name: "get_budget_status",
    description:
      "Returns the monthly budget, total spent and remaining budget. " +
      "If the user wants to know whether they can afford a new purchase, pass proposedAmount to get the exact result.",
    schema: z.object({
      proposedAmount: z.number().optional().describe("Optional amount in INR the user wants to spend"),
    }),
  }
);

export const allTools = [totalExpensesTool, categoryExpensesTool, breakdownTool, budgetStatusTool];

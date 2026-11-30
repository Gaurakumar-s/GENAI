// Assignment 06 - store business functions + custom tools
import { tool } from "langchain";
import * as z from "zod";
import { logTool } from "../common/llm.js";

// Fictional catalogue (INR)
export const products = [
  { id: 1, name: "Lenovo IdeaPad", category: "laptop", price: 45000, stock: 8, ram: "8GB" },
  { id: 2, name: "ASUS Vivobook", category: "laptop", price: 55000, stock: 5, ram: "16GB" },
  { id: 3, name: "MacBook Air", category: "laptop", price: 90000, stock: 3, ram: "16GB" },
  { id: 4, name: "Dell Inspiron", category: "laptop", price: 60000, stock: 0, ram: "16GB" },
  { id: 5, name: "Logitech Mouse", category: "accessories", price: 1500, stock: 20 },
  { id: 6, name: "Mechanical Keyboard", category: "accessories", price: 3500, stock: 12 },
];

const normalize = (text) => String(text).trim().toLowerCase().replace(/\s+/g, " ");

// "16GB" -> 16. Products without RAM (accessories) -> null
export function ramToNumber(ram) {
  if (!ram) return null;
  const n = parseInt(String(ram), 10);
  return Number.isFinite(n) ? n : null;
}

function withStockInfo(p) {
  return { ...p, inStock: p.stock > 0, availability: p.stock > 0 ? `In stock (${p.stock} units)` : "Out of stock" };
}

// exact name first, then partial match ("asus" -> ASUS Vivobook)
export function findProduct(productName) {
  const q = normalize(productName);
  return (
    products.find((p) => normalize(p.name) === q) ||
    products.find((p) => normalize(p.name).includes(q) || q.includes(normalize(p.name)))
  );
}

export function searchProduct(productName) {
  const p = findProduct(productName);
  if (!p) return { found: false, message: `No product named "${productName}" in our store.` };
  return { found: true, product: withStockInfo(p) };
}

export function filterProducts({ category, maxPrice, minRamGB }) {
  // number checks are done here (Gemini does not accept min/max rules in tool schemas)
  if (maxPrice !== undefined && (!Number.isFinite(maxPrice) || maxPrice < 0)) {
    return { error: "maxPrice must be 0 or more" };
  }
  if (minRamGB !== undefined && (!Number.isFinite(minRamGB) || minRamGB <= 0)) {
    return { error: "minRamGB must be a positive number" };
  }
  const cat = normalize(category);
  const matches = products.filter((p) => {
    if (normalize(p.category) !== cat) return false;
    if (maxPrice !== undefined && p.price > maxPrice) return false; // maxPrice is inclusive
    if (minRamGB !== undefined) {
      const ram = ramToNumber(p.ram);
      if (ram === null || ram < minRamGB) return false;
    }
    return true;
  });
  // out-of-stock items are returned too, but clearly marked
  return { count: matches.length, products: matches.map(withStockInfo) };
}

export function checkStock(productName) {
  const p = findProduct(productName);
  if (!p) return { found: false, message: `No product named "${productName}" in our store.` };
  return { found: true, name: p.name, stock: p.stock, inStock: p.stock > 0 };
}

// Bonus: combined price of selected products, checked against a budget
export function calculateTotal({ items, budget }) {
  const lines = [];
  for (const { productName, quantity = 1 } of items) {
    if (!Number.isInteger(quantity) || quantity < 1) return { ok: false, message: "quantity must be a whole number of at least 1" };
    const p = findProduct(productName);
    if (!p) return { ok: false, message: `Unknown product: ${productName}` };
    lines.push({ name: p.name, unitPrice: p.price, quantity, lineTotal: p.price * quantity, inStock: p.stock >= quantity });
  }
  const total = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const result = { ok: true, currency: "INR", lines, total };
  if (budget !== undefined) {
    result.budget = budget;
    result.withinBudget = total <= budget;
    result.difference = budget - total; // negative = over budget
  }
  return result;
}

// ---------- tools ----------

export const searchProductTool = tool(
  async ({ productName }) => {
    logTool("search_product", { productName });
    return JSON.stringify(searchProduct(productName));
  },
  {
    name: "search_product",
    description: "Looks up ONE product in OUR store by name. Returns store price (INR), RAM and stock.",
    schema: z.object({ productName: z.string().min(1).describe("Product name, e.g. MacBook Air") }),
  }
);

export const filterProductsTool = tool(
  async (input) => {
    logTool("filter_products", input);
    return JSON.stringify(filterProducts(input));
  },
  {
    name: "filter_products",
    description:
      "Lists OUR store products in a category, with optional max price (inclusive, INR) and minimum RAM in GB. " +
      "Results include stock; out-of-stock items are marked.",
    schema: z.object({
      category: z.string().min(1).describe("Category: laptop or accessories"),
      maxPrice: z.number().optional().describe("Maximum price in INR (inclusive)"),
      minRamGB: z.number().optional().describe("Minimum RAM in GB, e.g. 16"),
    }),
  }
);

export const checkStockTool = tool(
  async ({ productName }) => {
    logTool("check_stock", { productName });
    return JSON.stringify(checkStock(productName));
  },
  {
    name: "check_stock",
    description: "Checks if ONE product is available in OUR store right now.",
    schema: z.object({ productName: z.string().min(1).describe("Product name") }),
  }
);

export const calculateTotalTool = tool(
  async (input) => {
    logTool("calculate_total", input);
    return JSON.stringify(calculateTotal(input));
  },
  {
    name: "calculate_total",
    description: "Calculates the exact combined store price of selected products and optionally checks it against a budget.",
    schema: z.object({
      items: z
        .array(
          z.object({
            productName: z.string().min(1),
            quantity: z.number().optional().describe("How many, default 1"),
          })
        ),
      budget: z.number().optional().describe("Budget in INR"),
    }),
  }
);

export const customTools = [searchProductTool, filterProductsTool, checkStockTool, calculateTotalTool];

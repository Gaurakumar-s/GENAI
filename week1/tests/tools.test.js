// Tests the plain JavaScript business logic and tool validation (no API key needed)
// Run: npm run test:tools
import assert from "node:assert/strict";

process.env.GEMINI_API_KEY ||= "test-key-not-used"; // tools import common/llm.js, but these tests never call Gemini

const uni = await import("../04-university-helpdesk/tools.js");
const exp = await import("../05-expense-assistant/tools.js");
const shop = await import("../06-shopping-advisor/tools.js");

let passed = 0;
async function test(name, fn) {
  try {
    await fn();
    passed++;
    console.log("  PASS", name);
  } catch (e) {
    console.log("  FAIL", name, "\n      ", e.message);
    process.exitCode = 1;
  }
}

console.log("\nAssignment 04 - university lookup");
await test("attendance found", () => assert.match(uni.getUniversityInformation("attendance").information, /75%/));
await test("case + spaces", () => assert.equal(uni.getUniversityInformation("  LIBRARY ").found, true));
await test("'exams' maps to examination", () => assert.equal(uni.getUniversityInformation("exams").topic, "examination"));
await test("unknown topic -> not found", () => assert.equal(uni.getUniversityInformation("hostel wifi").found, false));
await test("blank topic -> not found", () => assert.equal(uni.getUniversityInformation("  ").found, false));
await test("tool rejects wrong input type", async () => {
  await assert.rejects(() => uni.universityTool.invoke({ topic: 123 }));
});
await test("tool returns JSON for unknown topic", async () => {
  const out = JSON.parse(await uni.universityTool.invoke({ topic: "parking" }));
  assert.equal(out.found, false);
});

console.log("\nAssignment 05 - expense maths (reference values)");
await test("total = 13,500", () => assert.equal(exp.getTotalExpenses().totalSpent, 13500));
await test("food = 2,200", () => assert.equal(exp.getCategoryExpenses("food").totalSpent, 2200));
await test("travel = 1,800", () => assert.equal(exp.getCategoryExpenses("Travel ").totalSpent, 1800));
await test("highest = shopping 5,500", () => {
  const b = exp.getExpenseBreakdown();
  assert.equal(b.highestCategory, "shopping");
  assert.equal(b.breakdown[0].total, 5500);
});
await test("breakdown matches reference table", () => {
  const map = Object.fromEntries(exp.getExpenseBreakdown().breakdown.map((r) => [r.category, r.total]));
  assert.deepEqual(map, { shopping: 5500, food: 2200, entertainment: 2200, travel: 1800, utilities: 1800 });
});
await test("remaining = 6,500", () => assert.equal(exp.getBudgetStatus().remainingBudget, 6500));
await test("extra 8,000 exceeds by 1,500", () => {
  const s = exp.getBudgetStatus(8000);
  assert.equal(s.fitsInBudget, false);
  assert.equal(s.exceedsBudgetBy, 1500);
});
await test("rent -> not found", () => assert.equal(exp.getCategoryExpenses("rent").found, false));
await test("starter data not mutated", () => assert.equal(exp.expenses.length, 10));
await test("budget tool rejects negative amount", async () => {
  const out = JSON.parse(await exp.budgetStatusTool.invoke({ proposedAmount: -5 }));
  assert.ok(out.error);
});

console.log("\nAssignment 06 - store logic");
await test("MacBook Air = 90,000", () => assert.equal(shop.searchProduct("macbook air").product.price, 90000));
await test("laptops <= 60,000 -> Lenovo, ASUS, Dell (inclusive)", () => {
  const names = shop.filterProducts({ category: "laptop", maxPrice: 60000 }).products.map((p) => p.name);
  assert.deepEqual(names, ["Lenovo IdeaPad", "ASUS Vivobook", "Dell Inspiron"]);
});
await test("16GB within 60,000 -> ASUS + Dell(out of stock)", () => {
  const r = shop.filterProducts({ category: "laptop", maxPrice: 60000, minRamGB: 16 }).products;
  assert.deepEqual(r.map((p) => [p.name, p.inStock]), [["ASUS Vivobook", true], ["Dell Inspiron", false]]);
});
await test("Dell out of stock", () => assert.equal(shop.checkStock("Dell Inspiron").inStock, false));
await test("RAM filter skips accessories", () =>
  assert.equal(shop.filterProducts({ category: "accessories", minRamGB: 8 }).count, 0));
await test("unknown product", () => assert.equal(shop.searchProduct("iPhone 15").found, false));
await test("bundle ASUS + mouse + keyboard = 60,000", () => {
  const r = shop.calculateTotal({
    items: [{ productName: "ASUS Vivobook", quantity: 1 }, { productName: "Logitech Mouse", quantity: 1 }, { productName: "Mechanical Keyboard", quantity: 1 }],
    budget: 60000,
  });
  assert.equal(r.total, 60000);
  assert.equal(r.withinBudget, true);
});
await test("filter tool rejects negative price", async () => {
  const out = JSON.parse(await shop.filterProductsTool.invoke({ category: "laptop", maxPrice: -1 }));
  assert.ok(out.error);
});

console.log(`\n${passed} tests passed${process.exitCode ? ", some FAILED" : ""}\n`);

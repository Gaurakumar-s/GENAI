// Sends ONE test request and prints it nicely (I use this for the screenshots)
// Usage: node tests/send.js <assignment> <case number>
// Example: node tests/send.js 4 2
import { suites } from "./cases.js";

const [n, k] = process.argv.slice(2).map(Number);
const suite = suites[n];
const testCase = suite?.cases[k - 1];
if (!testCase) {
  console.log("usage: node tests/send.js <1-6> <case number>");
  process.exit(1);
}

const [name, body] = testCase;
const path = new URL(suite.url).pathname;

console.log(`\x1b[1mTest: ${name}\x1b[0m`);
console.log(`POST ${path}`);
console.log(JSON.stringify(body, null, 2));
console.log("\nwaiting for response...\n");

const res = await fetch(suite.url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});
const data = await res.json();
const color = res.status === 200 ? "\x1b[32m" : "\x1b[33m";
console.log(`${color}HTTP ${res.status}\x1b[0m`);
console.log(data.response ?? `error: ${data.error}`);

// Sends the acceptance-test requests to the running servers and prints the answers.
// 1. Start the server(s) first, e.g. `npm run a1` in another terminal
// 2. Run: npm run test:api            (all running servers)
//     or: npm run test:api -- 4       (only assignment 04)
// Results are also saved to tests/results/ for the submission.
import fs from "node:fs";

import { suites } from "./cases.js";

const WAIT_MS = Number(process.env.WAIT_MS || 15000);
const only = process.argv[2] ? [Number(process.argv[2])] : Object.keys(suites).map(Number);
fs.mkdirSync(new URL("./results/", import.meta.url), { recursive: true });

for (const n of only) {
  const { url, cases } = suites[n];
  let report = `# Assignment 0${n} - test results\n\nEndpoint: \`POST ${url.replace("http://localhost", "localhost")}\`\n\n`;
  console.log(`\n========== Assignment 0${n} (${url}) ==========`);
  for (const [name, body] of cases) {
    await new Promise((r) => setTimeout(r, WAIT_MS)); // free Gemini tier has a requests-per-minute limit
    try {
      const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      const text = data.response ?? data.error;
      console.log(`\n--- ${name} -> HTTP ${res.status}\n${text}`);
      report += `## ${name}\n\nRequest:\n\`\`\`json\n${JSON.stringify(body, null, 2)}\n\`\`\`\n\nHTTP ${res.status}\n\`\`\`\n${text}\n\`\`\`\n\n`;
    } catch (e) {
      console.log(`\n--- ${name} -> server not running? (${e.cause?.code || e.message})`);
      report = null;
      break;
    }
  }
  if (report) fs.writeFileSync(new URL(`./results/assignment-0${n}.md`, import.meta.url), report);
}

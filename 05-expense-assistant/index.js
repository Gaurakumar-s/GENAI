// Assignment 05 - AI Smart Expense Assistant (four custom tools, one agent)
import { createAgent } from "langchain";
import { llm, runAgent, isNonEmptyString } from "../common/llm.js";
import { createApp, sendAnswer, sendUpstreamError, start } from "../common/server.js";
import { allTools } from "./tools.js";

const agent = createAgent({
  model: llm,
  tools: allTools,
  systemPrompt: `
You are a personal budgeting assistant. All amounts are in INR for one month.

- Every number you mention must come from a tool result. Never do your own arithmetic for totals.
- Use as many tools as needed. Combined questions (e.g. top category AND remaining budget) need more than one tool.
- To check whether a purchase fits, call get_budget_status with proposedAmount.
- If a category has found=false, say there are no recorded expenses for it.
- Saving suggestions must be based on the actual breakdown (mention the real top categories).
  Clearly separate facts (from tools) from your advice.
- Write amounts like "INR 13,500". Keep the answer short and friendly.
`,
});

const app = createApp();

app.post("/expenses/chat", async (req, res) => {
  const { prompt } = req.body ?? {};
  if (!isNonEmptyString(prompt)) {
    return res.status(400).json({ error: "prompt must be a non-empty string" });
  }

  try {
    const answer = await runAgent(agent, prompt.trim());
    return sendAnswer(res, answer);
  } catch (err) {
    return sendUpstreamError(res, err, "Expense agent");
  }
});

start(app, process.env.PORT || 3005, "Smart Expense Assistant");

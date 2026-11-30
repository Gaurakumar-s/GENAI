// Shared setup used by assignments 02 to 06 (LangChain + Gemini)
import "dotenv/config";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

// STEP 1 - check the key exists (never print the key itself)
if (!process.env.GEMINI_API_KEY) {
  throw new Error("Missing GEMINI_API_KEY in .env");
}

export const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

// STEP 2 - one reusable chat model, created once (not inside every request)
export const llm = new ChatGoogleGenerativeAI({
  model: MODEL,
  apiKey: process.env.GEMINI_API_KEY,
  temperature: 0.3, // low temperature = less random answers
  maxRetries: 2,
});

// Gemini sometimes returns content as an array of parts, so this gets plain text out
export function getText(message) {
  if (!message) return "";
  if (typeof message.text === "string" && message.text.trim()) return message.text.trim();
  const content = message.content;
  if (typeof content === "string") return content.trim();
  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === "string" ? part : part?.text || ""))
      .join("")
      .trim();
  }
  return "";
}

// Small helper for request validation
export function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

// Runs an agent and returns only the final AI answer text (no tool messages)
export async function runAgent(agent, prompt) {
  const result = await agent.invoke(
    { messages: [{ role: "user", content: prompt }] },
    {
      // callback logs EVERY tool call (also Tavily), to prove tools really ran
      callbacks: [
        {
          handleToolStart(tool, input, runId, parentRunId, tags, metadata, runName) {
            const name = runName || tool?.name || "tool";
            console.log(`[agent] tool started: ${name} input=${input}`);
          },
          handleToolError(err) {
            console.log(`[agent] tool error: ${err?.message || err}`);
          },
        },
      ],
    }
  );
  const steps = result.messages.map((m) => m.type || m._getType?.()).join(" -> ");
  console.log(`[agent] message flow: ${steps}`);
  return getText(result.messages.at(-1));
}

// Prints which tools were called, so the terminal logs show real tool execution
export function logTool(name, input) {
  console.log(`[tool] ${name} called with`, JSON.stringify(input));
}

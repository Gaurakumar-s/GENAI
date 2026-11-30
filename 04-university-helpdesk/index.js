// Assignment 04 - AI University Helpdesk Agent (one custom tool)
import { createAgent } from "langchain";
import { llm, runAgent, isNonEmptyString } from "../common/llm.js";
import { createApp, sendAnswer, sendUpstreamError, start } from "../common/server.js";
import { universityTool, AVAILABLE_TOPICS } from "./tools.js";

// Only topic NAMES go in the prompt, not the policies, so the agent must use the tool
const agent = createAgent({
  model: llm,
  tools: [universityTool],
  systemPrompt: `
You are a university helpdesk assistant.

- For ANY question about university rules, dates or policies, call get_university_information first.
- Topics that exist: ${AVAILABLE_TOPICS.join(", ")}. Map the student's words to the right topic
  (e.g. "exams" -> examination, "closing time" -> library, "late homework" -> assignments).
- If the question covers several topics, call the tool once for each topic.
- If the tool returns found=false, or the topic is not in the list, say that the information is not available
  and suggest contacting the university office. Never make up a policy.
- Do not add consequences, guarantees or numbers that the tool did not give.
  Example: meeting a CGPA rule means "eligible to apply", not "guaranteed".
- You may compare the student's numbers with the policy (e.g. 70% is below 75%).
- Reply in 2-4 short, clear sentences.
`,
});

const app = createApp();

app.post("/helpdesk/chat", async (req, res) => {
  const { prompt } = req.body ?? {};
  if (!isNonEmptyString(prompt)) {
    return res.status(400).json({ error: "prompt must be a non-empty string" });
  }

  try {
    const answer = await runAgent(agent, prompt.trim());
    return sendAnswer(res, answer);
  } catch (err) {
    return sendUpstreamError(res, err, "Helpdesk agent");
  }
});

start(app, process.env.PORT || 3004, "University Helpdesk Agent");

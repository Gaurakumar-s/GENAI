# Week 1 Assignments - AI Engineering

All 6 assignments are in this repo, one folder each. Built with Express, Gemini, LangChain, Tavily and Zod (same packages we used in class).

| # | Assignment | Port | Endpoint |
|---|---|---|---|
| 01 | Customer Support Assistant (Gemini SDK) | 3001 | POST /support/reply |
| 02 | Interview Feedback System (LangChain) | 3002 | POST /interview/evaluate |
| 03 | Career Research Assistant (agent + Tavily) | 3003 | POST /career/analyze |
| 04 | University Helpdesk Agent (custom tool) | 3004 | POST /helpdesk/chat |
| 05 | Smart Expense Assistant (4 tools) | 3005 | POST /expenses/chat |
| 06 | Shopping Advisor (custom tools + Tavily) | 3006 | POST /shopping/chat |

## How to run

Needs Node.js 18 or newer, a Gemini API key (free at Google AI Studio) and, for 03 and 06, a Tavily API key.

```
npm install
cp .env.example .env
```
Then add your keys in `.env`: `GEMINI_API_KEY`, and `TAVILY_API_KEY` for 03 and 06.

Start any assignment with `npm run a1` ... `npm run a6`.

## Testing

- `npm run test:tools` checks the tool functions (totals, filters etc.) without calling the AI.
- `npm run test:api` sends all the test cases from the assignment to the servers that are running. You can also do `npm run test:api -- 4` for one assignment.
- Outputs are saved in `tests/results/`. The server terminal prints `[tool]` lines whenever a tool runs.
- `node tests/send.js <assignment> <case>` sends one test case and prints it (used for the screenshots).
- Screenshots of every test case and of each server log are in `tests/screenshots/`. `Week1.postman_collection.json` has all the requests for Postman.

Note: the free Gemini key has a per-minute limit, so the test script waits 15 seconds between requests.

## Some things I made sure of

- Request is checked before calling Gemini. Wrong input gives 400.
- If Gemini or Tavily fails (or the answer is empty) it gives 502.
- Only the final answer text is sent back, not the tool messages.
- Calculations are done in JavaScript, not by the AI.
- The prompts say user text and search results are just data, so instructions inside them are ignored.

`common/` has the code I reused in every assignment (model setup and the Express helpers).

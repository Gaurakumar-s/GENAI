# 01 - Customer Support Assistant

Writes a reply to a customer complaint using the company policies. Uses the Gemini SDK directly (`@google/genai`).

Run: `npm run a1` (port 3001)

**POST /support/reply**
```json
{ "customerName": "Rahul", "complaint": "I received a damaged product yesterday.", "tone": "professional" }
```
Returns `{ "response": "..." }`

- customerName and complaint can't be empty
- tone has to be professional, friendly or apologetic
- otherwise 400. If Gemini fails, 502.

How I did it: the policies are in a separate constant and go into `systemInstruction`. The complaint goes in the prompt inside quotes. I told the model to only use the given policies and to never promise refunds or compensation. The Gemini client is created once at the top, not inside the route.

Tested: damaged product, return after 15 days, refund pending, INR 10,000 compensation demand, cancel shipped order, empty complaint, wrong tone. Outputs are in `tests/results/assignment-01.md`.

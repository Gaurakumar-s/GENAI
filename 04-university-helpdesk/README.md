# 04 - University Helpdesk Agent

Answers student questions using the university data through one custom tool. No Tavily here.

Run: `npm run a4` (port 3004)

**POST /helpdesk/chat** with `{ "prompt": "What happens if my attendance is 70%?" }`

Tool: `get_university_information({ topic })`, in `tools.js`
- normal JS function first: lowercases/trims the topic and matches things like "exams" -> examination
- wrapped with `tool()` and a Zod schema
- if nothing matches it returns found: false, so the agent says the info isn't available

I only put the topic names in the system prompt, not the actual rules, so the agent has to call the tool. For questions about 2 topics it calls the tool twice. Every call is printed in the terminal.

Tested: library at 9 PM, fee deadline, 70% attendance, exams + fees, hostel wifi password, 9.2 CGPA scholarship, empty prompt.

# 03 - Career Research Assistant

Searches the web (Tavily) for what companies want for a role, compares it with your skills and gives a roadmap. Uses `createAgent()` with the Tavily tool.

Run: `npm run a3` (port 3003), needs TAVILY_API_KEY.

**POST /career/analyze**
```json
{
  "targetRole": "Backend Developer",
  "currentSkills": ["JavaScript", "Node.js", "Express", "MongoDB"],
  "experienceLevel": "Fresher",
  "location": "India"
}
```
- targetRole, experienceLevel and location are required
- currentSkills has to be an array of strings (empty array is ok)
- bonus: optional `weeksAvailable` (1-52), default is 4 weeks

The answer has 6 parts: market requirements, strengths, skill gaps, roadmap, projects and sources.

In the system prompt I made the agent search before saying anything about the market, only give links that came from the search, and say so if there isn't enough info. If the search fails the API gives 502 instead of making something up.

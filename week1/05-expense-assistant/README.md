# 05 - Smart Expense Assistant

Answers questions about spending using 4 custom tools. All the maths is in JavaScript (reduce/filter), the AI only explains it.

Run: `npm run a5` (port 3005)

**POST /expenses/chat** with `{ "prompt": "Where am I spending the most money and how much budget is left?" }`

Tools (in `tools.js`):
- `get_total_expenses` - total spent
- `get_category_expenses({ category })` - one category, or found: false
- `get_expense_breakdown` - total per category, highest first
- `get_budget_status({ proposedAmount? })` - budget, spent, remaining

I added an optional `proposedAmount` to the budget tool so "can I spend 8000 more" is calculated in code (it goes over by INR 1,500) instead of the AI doing the subtraction.

Expected numbers (checked in `npm run test:tools`): food 2200, travel 1800, shopping 5500, entertainment 2200, utilities 1800, total 13500, remaining 6500.

Note: Gemini gave an error when I used `.positive()` in the Zod schema, so I check the number inside the function instead.

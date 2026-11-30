# Assignment 05 - test results

Endpoint: `POST localhost:3005/expenses/chat`

## Total spent

Request:
```json
{
  "prompt": "How much have I spent?"
}
```

HTTP 200
```
You have spent a total of INR 13,500 this month.
```

## Food

Request:
```json
{
  "prompt": "How much did I spend on food?"
}
```

HTTP 200
```
You spent INR 2,200 on food this month.
```

## Highest category

Request:
```json
{
  "prompt": "Which category is highest?"
}
```

HTTP 200
```
Your highest spending category is shopping, with a total of INR 5,500.
```

## Remaining budget

Request:
```json
{
  "prompt": "How much budget remains?"
}
```

HTTP 200
```
You have INR 6,500 remaining in your monthly budget (out of INR 20,000 total budget, with INR 13,500 spent).
```

## Extra 8,000

Request:
```json
{
  "prompt": "Can I spend another INR 8,000?"
}
```

HTTP 200
```
You currently have INR 6,500 remaining in your budget. Spending an additional INR 8,000 would exceed your monthly budget of INR 20,000 by INR 1,500, so it doesn't fit right now.
```

## Reduce expenses

Request:
```json
{
  "prompt": "How can I reduce expenses?"
}
```

HTTP 200
```
Based on your spending breakdown, here is how your expenses are distributed:

- **Shopping**: INR 5,500 (your highest category)
- **Food**: INR 2,200
- **Entertainment**: INR 2,200
- **Travel**: INR 1,800
- **Utilities**: INR 1,800

### Saving Suggestions
Since shopping is your highest expense category, trimming back on non-essential purchases there would be the quickest way to lower your overall spending. You could also look at small reductions in your food and entertainment budgets (both at INR 2,200) by cooking at home more often or choosing free or low-cost entertainment options.
```

## Rent

Request:
```json
{
  "prompt": "How much did I spend on rent?"
}
```

HTTP 200
```
There are no recorded expenses for rent.
```

## Combined question

Request:
```json
{
  "prompt": "Where am I spending the most money and how much budget is left?"
}
```

HTTP 200
```
You are spending the most money on **shopping** (INR 5,500). 

Out of your monthly budget of INR 20,000, you have **INR 6,500** left (total spent is INR 13,500).
```

## Empty prompt (400)

Request:
```json
{
  "prompt": "   "
}
```

HTTP 400
```
prompt must be a non-empty string
```


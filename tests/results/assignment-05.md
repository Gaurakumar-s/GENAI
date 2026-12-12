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
You spent INR 2,200 on food this month across 3 transactions.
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
Your highest spending category is **shopping**, with a total of **INR 5,500**.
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
You have **INR 6,500** remaining out of your monthly budget of **INR 20,000** (total spent so far: **INR 13,500**).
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
You currently have INR 6,500 remaining in your budget, and you've spent INR 13,500 out of your INR 20,000 monthly budget. 

Spending another INR 8,000 would exceed your budget by INR 1,500 (leaving you with a negative balance of INR -1,500), so it doesn't fit in your budget right now!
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
Here is your expense breakdown for this month, ordered from highest to lowest:

- **Shopping**: INR 5,500
- **Food**: INR 2,200
- **Entertainment**: INR 2,200
- **Travel**: INR 1,800
- **Utilities**: INR 1,800

### Saving Tips:
- Since **shopping** is your highest expense (INR 5,500), you could try setting a strict monthly limit for non-essential purchases or waiting 48 hours before buying items in your cart.
- You are spending equally on **food** (INR 2,200) and **entertainment** (INR 2,200). Look for free entertainment options or try cooking more meals at home to trim these down.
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
Your remaining budget for the month is **INR 6,500** (out of a total monthly budget of INR 20,000, with total spending at INR 13,500).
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


# 06 - Shopping Advisor

Helps pick products from the store and compares with online prices when asked. One agent with 3 custom tools + Tavily (+ 1 bonus tool).

Run: `npm run a6` (port 3006), needs TAVILY_API_KEY.

**POST /shopping/chat** with `{ "prompt": "I am a software engineering student looking for a laptop within 60000 with at least 16GB RAM. What should I buy from your store?" }`

Tools:
- `search_product({ productName })` - price, RAM, stock of one product
- `filter_products({ category, maxPrice?, minRamGB? })` - filtering is done in JS, maxPrice is inclusive
- `check_stock({ productName })`
- `calculate_total({ items, budget? })` - bonus, adds up a bundle and checks the budget
- Tavily - only for online prices / comparisons

Some details:
- RAM is stored as "16GB", so I convert it to a number first. Accessories don't have RAM so they are skipped in the RAM filter.
- Dell Inspiron has 0 stock, so it is shown as out of stock and not recommended.
- For comparisons the answer shows our store price and online price separately with links, and says the models might not be exactly the same.
- General questions like "what is an operating system" are answered without tools.

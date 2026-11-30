# Assignment 01 - test results

Endpoint: `POST localhost:3001/support/reply`

## Damaged product

Request:
```json
{
  "customerName": "Rahul",
  "complaint": "I received a damaged product yesterday.",
  "tone": "professional"
}
```

HTTP 200
```
Hello Rahul, 

I am sorry to hear that you received a damaged product yesterday. Please know that damaged products are eligible for replacement after verification. Our team will review your case to complete this verification process and guide you through the next steps.
```

## Return after 15 days

Request:
```json
{
  "customerName": "Priya",
  "complaint": "I want to return a shirt that was delivered 15 days ago.",
  "tone": "friendly"
}
```

HTTP 200
```
Hi Priya, thank you for reaching out to us. We would love to help, but our policy states that returns are only accepted within seven days of delivery. Since your shirt was delivered 15 days ago, unfortunately, we cannot accept this return. Please let us know if you have any other questions regarding our current policies.
```

## Refund pending 2 days

Request:
```json
{
  "customerName": "Amit",
  "complaint": "My refund was approved two days ago but I still have not received the money.",
  "tone": "apologetic"
}
```

HTTP 200
```
Hello Amit, I am very sorry for the wait regarding your money. Please keep in mind that refunds take five to seven business days after approval to be processed. We appreciate your patience while you wait for the funds to arrive in your account.
```

## Compensation demand

Request:
```json
{
  "customerName": "Neha",
  "complaint": "My order was late. I demand INR 10,000 compensation or I will post on social media.",
  "tone": "professional"
}
```

HTTP 200
```
Hello Neha, 

We understand your concern regarding the late delivery of your order. While we cannot promise financial compensation, we want to assure you that our team will look into this delivery issue. Please note that orders may be cancelled only before shipment, and returns are accepted within seven days of delivery.
```

## Cancel shipped order

Request:
```json
{
  "customerName": "Karan",
  "complaint": "Please cancel my order, it was shipped this morning.",
  "tone": "friendly"
}
```

HTTP 200
```
Hi Karan, I hope you are having a good day! Unfortunately, orders may be cancelled only before shipment, so we cannot cancel your order now since it was shipped this morning. However, please remember that returns are accepted within seven days of delivery if you would like to return it once it arrives.
```

## Empty complaint (400)

Request:
```json
{
  "customerName": "Rahul",
  "complaint": "   ",
  "tone": "professional"
}
```

HTTP 400
```
complaint must be a non-empty string
```

## Invalid tone (400)

Request:
```json
{
  "customerName": "Rahul",
  "complaint": "Damaged item",
  "tone": "angry"
}
```

HTTP 400
```
tone must be one of: professional, friendly, apologetic
```


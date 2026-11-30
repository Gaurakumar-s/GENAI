# Assignment 04 - test results

Endpoint: `POST localhost:3004/helpdesk/chat`

## Library at 9 PM

Request:
```json
{
  "prompt": "Can I enter the library at 9 PM?"
}
```

HTTP 200
```
The library is open from 8 AM to 10 PM. Since 9 PM is within this timeframe, you can enter the library at that time.
```

## Fee deadline

Request:
```json
{
  "prompt": "When must I pay fees?"
}
```

HTTP 200
```
The semester fee payment deadline is December 5. Please ensure you make your payment by this date.
```

## 70% attendance

Request:
```json
{
  "prompt": "Is 70% attendance enough?"
}
```

HTTP 200
```
Your attendance of 70% is below the university's minimum requirement of 75%. Please ensure you improve your attendance to meet the policy standards.
```

## Two topics

Request:
```json
{
  "prompt": "When are exams and when are fees due?"
}
```

HTTP 200
```
End-term examinations begin on December 15. The semester fee payment deadline is December 5.
```

## Missing info

Request:
```json
{
  "prompt": "What is the hostel Wi-Fi password?"
}
```

HTTP 200
```
Information regarding the hostel Wi-Fi password is not available. Please contact the university office for assistance with this matter.
```

## Scholarship not guaranteed

Request:
```json
{
  "prompt": "Am I guaranteed a scholarship with 9.2 CGPA?"
}
```

HTTP 200
```
A CGPA above 9 makes you eligible to apply for a merit scholarship. However, meeting this requirement means you are eligible to apply, not guaranteed to receive it. Please contact the university office if you need further details.
```

## Empty prompt (400)

Request:
```json
{
  "prompt": ""
}
```

HTTP 400
```
prompt must be a non-empty string
```


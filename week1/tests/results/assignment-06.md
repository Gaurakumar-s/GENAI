# Assignment 06 - test results

Endpoint: `POST localhost:3006/shopping/chat`

## MacBook price

Request:
```json
{
  "prompt": "What is the price of the MacBook Air?"
}
```

HTTP 200
```
The MacBook Air is priced at **₹90,000** in our store and is currently in stock (3 units available).
```

## Laptops <= 60,000

Request:
```json
{
  "prompt": "Which laptops do you have under or equal to INR 60,000?"
}
```

HTTP 200
```
Here are the laptops available in our store under or equal to INR 60,000:

1. **Lenovo IdeaPad**
   - **Price:** INR 45,000
   - **RAM:** 8GB
   - **Status:** In stock (8 units)

2. **ASUS Vivobook**
   - **Price:** INR 55,000
   - **RAM:** 16GB
   - **Status:** In stock (5 units)

3. **Dell Inspiron**
   - **Price:** INR 60,000
   - **RAM:** 16GB
   - **Status:** Out of stock
```

## Dell availability

Request:
```json
{
  "prompt": "Is the Dell Inspiron available?"
}
```

HTTP 200
```
The Dell Inspiron is currently **out of stock** in our store.
```

## Recommend 16GB

Request:
```json
{
  "prompt": "I am a software engineering student looking for a laptop within 60000 with at least 16GB RAM. What should I buy from your store?"
}
```

HTTP 200
```
For your budget of ₹60,000 and requirement of at least 16GB RAM, we have the following option currently available in our store:

* **ASUS Vivobook**
  * **Price:** ₹55,000
  * **RAM:** 16GB
  * **Status:** In stock (5 units)

*(Note: We also carry the Dell Inspiron with 16GB RAM priced at ₹60,000, but it is currently out of stock.)*

The **ASUS Vivobook** fits well within your budget, leaves room to spare, and meets your hardware requirements for software engineering.
```

## Online comparison

Request:
```json
{
  "prompt": "Compare the ASUS Vivobook price in your store with online prices."
}
```

HTTP 200
```
Here is the price comparison for the ASUS Vivobook:

* **Our Store Price:** ₹55,000 (16GB RAM, In Stock)
* **Online Market Prices:** Online prices for various ASUS Vivobook models typically range from around ₹39,990 to over ₹1,30,000 depending on the specific series, processor, and configuration. 

*(Note: Since our catalogue does not list exact model numbers, this web comparison may not be a like-for-like match.)*

**Sources:**
- [HT Tech - Asus Laptops Price In India](https://tech.hindustantimes.com/amp/laptop-finder/asus)
- [Gizmochina - VivoBook 15 Archives](https://www.gizmochina.com/tag/vivobook-15/feed)
- [Flipkart - Asus Vivobook 14](https://www.flipkart.com/q/asus-vivobook-14)
- [Media Infoline - ASUS Introduces Design You Can Feel](https://www.mediainfoline.com/techno/asus-introduces-design-you-can-feel-with-vivobook-laptop-announcements-and-zenbook-pre-orders)
- [Alibaba - ASUS Vivobook Buying Guide](https://electronics.alibaba.com/buyingguides/asus-vivobook-buying-guide-what-to-choose-in-2024)
```

## Laptop + accessories

Request:
```json
{
  "prompt": "I want a laptop plus a mouse and keyboard, total within INR 60,000. What can I get?"
}
```

HTTP 200
```
Within your budget of INR 60,000, you have two great bundle options using items currently in stock:

### Option 1 (Higher specs - Exactly INR 60,000)
* **ASUS Vivobook** (Laptop, 16GB RAM): INR 55,000 *(In stock)*
* **Logitech Mouse** (Accessories): INR 1,500 *(In stock)*
* **Mechanical Keyboard** (Accessories): INR 3,500 *(In stock)*
* **Total:** **INR 60,000** (Fits your budget perfectly)

### Option 2 (Budget-friendly - INR 50,000)
* **Lenovo IdeaPad** (Laptop, 8GB RAM): INR 45,000 *(In stock)*
* **Logitech Mouse** (Accessories): INR 1,500 *(In stock)*
* **Mechanical Keyboard** (Accessories): INR 3,500 *(In stock)*
* **Total:** **INR 50,000** (Leaves you with INR 10,000 to spare)

*(Note: The Dell Inspiron is also available in our catalog for INR 60,000, but it is currently out of stock.)*
```

## General question

Request:
```json
{
  "prompt": "What is an operating system?"
}
```

HTTP 200
```
An **operating system (OS)** is the core software that manages a computer's hardware and software resources. It acts as an intermediary between the user/applications and the physical computer hardware. 

Key functions of an operating system include:
* **Hardware Management:** Controlling the CPU, memory, storage devices, and peripherals (like keyboards and printers).
* **Process Management:** Running, scheduling, and multitasking different applications and programs.
* **File Management:** Organizing, reading, and writing data on storage drives.
* **User Interface:** Providing a way for users to interact with the computer, whether through a graphical interface (GUI) like Windows/macOS or a command-line interface (CLI).

Common examples include Microsoft Windows, macOS, Linux, iOS, and Android.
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


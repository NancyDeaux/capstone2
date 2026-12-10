# Sip Happens | Coffee House
A single-page storefront and interactive barista assistant for **Sip Coffee House**, a small-batch coffee shop in New Orleans' Warehouse District.

## 1. Business Theme
**Sip Coffee House** is an independent New Orleans coffee shop located at 412 Tchoupitoulas St in the Warehouse District. The brand centers on bold, small-batch NOLA roasts, slow-steeped chicory cold brew, and house-made syrups (such as roasted banana, pandan, and caramelized brown butter toffee), with accessible plant-based and dairy-free drink options.

---

## 2. Live GitHub Pages Link
**Live Site** https://nancydeaux.github.io/capstone2/

---

## 3. GitHub Repository Link
 **Repository:** https://github.com/NancyDeaux/capstone2.git

 ## 4. How `proxy-key` Is Used
Because this storefront is a static front-end site hosted on GitHub Pages, storing an AI API key directly in `script.js` would expose it publicly in the browser. Instead, `script.js` sends `POST` requests containing the `system` prompt and user `message` to a secure backend proxy server (`https://proxy-key-on5b.onrender.com/chat`). The Render proxy holds the API key safely in server-side environment variables, forwards the request to the AI model, and returns only the generated `reply` to the client.

## 5. What the System Prompt Allows the Chatbot to Answer
The **Ask a Barista** chatbot is strictly scoped to verified Sip Coffee House business information:
* **Signature Menu & Pricing:** Details, sizes, prices, and descriptions for all 5 menu items (Chicory Velvet Cold Brew, Roasted Banana & Toasted Pecan Cortado, Pandan Matcha Cloud Latte, "Morning Rush" Spiced Mocha Croissant Box, and Brown Butter Toffee Shakerato).
* **Dietary & Allergen Info:** Dairy-free, plant-based, and tree-nut details for specific drinks.
* **Hours & Location:** Weekday/weekend operating hours, daily Cold Brew Happy Hour (2:00 PM – 4:00 PM), street address, phone number, and email.
* **Pickup Notes:** Queueing quick pickup notes (6–8 minute prep estimate, pay at counter).
* **Guardrails:** The system prompt explicitly instructs the bot never to invent off-menu items or discounts, and to politely decline unrelated off-topic questions (such as coding, trivia, weather, or other restaurants).

## 6. Completed Challenges
1. **G. Light / Dark Theme Toggle:** Added a persistent light/dark mode button in the navigation bar using Tailwind CSS v4's `@custom-variant dark` rule and `localStorage` so the user's theme preference is saved across page reloads without a flash of unstyled content.
2. **A. Products from data:** Menu items live in a `products` JavaScript array in `script.js`, and `showProducts()` dynamically creates and renders each card into `#product-grid` with dietary/feature badges, pricing, serving size, and description.


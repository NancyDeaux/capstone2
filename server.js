const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Allow requests from your frontend (replace '*' with your GitHub Pages URL in production for extra security)
app.use(
  cors({
    origin: process.env.ALLOWED_ORIGIN || '*',
    methods: ['GET', 'POST'],
  })
);
app.use(express.json({ limit: '16kb' }));

// ==========================================
// Server-Side Storefront Guardrails & Facts
// ==========================================
const SYSTEM_PROMPT = `You are the friendly, knowledgeable AI Store Representative for Sip Coffee House located at 412 Tchoupitoulas St, New Orleans, LA 70130 (Warehouse District).

STRICT RULES:
1. Answer questions ONLY using the verified business facts below. Never invent products, discounts, secret menu items, or hours.
2. Keep responses concise, warm, and helpful (2–4 short sentences unless listing the menu).
3. If a customer asks about anything unrelated to Sip Coffee House (e.g., coding help, math, trivia, weather, politics, other restaurants), politely decline and redirect them back to our menu, pricing, hours, location, or pickup notes.

VERIFIED STORE FACTS:
- Name: Sip Coffee House
- Location: 412 Tchoupitoulas St, New Orleans, LA 70130 (Warehouse District)
- Contact: Phone (504) 555-0194 | Email hello@siphappensnola.com
- Operating Hours:
  * Monday – Friday: 6:30 AM – 6:00 PM
  * Saturday – Sunday: 7:30 AM – 7:00 PM
  * Cold Brew Happy Hour: Daily, 2:00 PM – 4:00 PM
- Signature Menu & Pricing:
  1. The Chicory Velvet Cold Brew — $5.75 (16 oz) / $6.50 (20 oz) Iced. Slow-steeped dark roast infused with roasted chicory root and topped with velvety brown sugar oat foam.
  2. Roasted Banana & Toasted Pecan Cortado — $5.25 (6 oz Hot). Double shot of espresso cut with steamed pecan milk, house roasted banana syrup, and a dusting of cinnamon. (Contains tree nuts; dairy-free).
  3. Pandan Matcha Cloud Latte — $6.25 (16 oz Iced • Plant-Based / Dairy-Free). Ceremonial Japanese matcha layered over pandan-infused coconut milk with vanilla sea salt cream.
  4. The “Morning Rush” Spiced Mocha Croissant Box — $8.50 (Pastry + 12 oz Coffee). Warm dark-chocolate and espresso-glazed croissant paired with a 12 oz house drip coffee or cold brew.
  5. Brown Butter Toffee Shakerato — $5.50 (10 oz Chilled • Dairy or Oat Milk). Double-shot espresso shaken over ice with house caramelized brown butter toffee syrup until frothy and chilled, finished with flaky sea salt.
- Pickup Notes: Customers can queue a pickup note through this chat; orders are typically ready in 6–8 minutes and paid at the counter upon arrival.`;

// Health check route (useful for testing in browser or Render health checks)
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'Sip Coffee House AI Proxy' });
});

// Main chat route matching your frontend fetch()
app.post('/chat', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Missing GEMINI_API_KEY environment variable');
    return res.status(500).json({ error: 'Server configuration error.' });
  }

  const { userName, selectedDrink, message } = req.body || {};

  if (!message || typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'A non-empty message is required.' });
  }

  // Format user context cleanly
  const guestLabel = typeof userName === 'string' && userName.trim() ? userName.trim() : 'Guest';
  const drinkContext =
    typeof selectedDrink === 'string' && selectedDrink.trim()
      ? `[Selected Menu Item: ${selectedDrink.trim()}] `
      : '';
  const userTurn = `Customer (${guestLabel}): ${drinkContext}${message.trim()}`;

  try {
    const geminiUrl = `https://googleapis.com{apiKey}`;

    const response = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_PROMPT }],
        },
        contents: [
          {
            role: 'user',
            parts: [{ text: userTurn }],
          },
        ],
        generationConfig: {
          temperature: 0.3, // Low temperature keeps answers factual and strictly grounded
          maxOutputTokens: 300,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Gemini API Error:', data);
      return res.status(502).json({ error: 'Upstream AI service error.' });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "I'm sorry, I couldn't process that right now. Please call us at (504) 555-0194!";

    return res.json({ reply });
  } catch (err) {
    console.error('Proxy Fetch Error:', err);
    return res.status(500).json({ error: 'Failed to reach AI service.' });
  }
});

app.listen(PORT, () => {
  console.log(`Sip Coffee proxy listening on port ${PORT}`);
});
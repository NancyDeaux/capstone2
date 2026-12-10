// --- Theme Toggle (Light / Dark) ---
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeLabel = document.getElementById("theme-label");

function updateThemeButton() {
  const isDark = document.documentElement.classList.contains("dark");
  if (themeIcon) themeIcon.textContent = isDark ? "☀️" : "🌙";
  if (themeLabel) themeLabel.textContent = isDark ? "Light" : "Dark";
}

if (themeToggle) {
  updateThemeButton();
  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateThemeButton();
  });
}

// --- Barista Chat ---
const proxyUrl = "https://proxy-key-on5b.onrender.com/chat";

const systemPrompt = `You are the friendly, knowledgeable AI Store Representative for Sip Coffee House located at 412 Tchoupitoulas St, New Orleans, LA 70130 (Warehouse District).

STRICT RULES:
1. Answer questions ONLY using the verified business facts below. Never invent products, discounts, secret menu items, or hours.
2. Keep responses concise, warm, and helpful (2–4 short sentences unless listing the menu).
3. If a customer asks about anything unrelated to Sip Coffee House (e.g., coding help, math, trivia, weather, politics, other restaurants), politely decline and redirect them back to our menu, pricing, hours, location, or pickup notes.

VERIFIED STORE FACTS:
- Name: Sip Coffee House
- Location: 412 Tchoupitoulas St, New Orleans, LA 70130 (Warehouse District)
- Contact: Phone (504) 555-0194 | Email hello@siphappensnola.com
- Operating Hours:
  - Monday – Friday: 6:30 AM – 6:00 PM
  - Saturday – Sunday: 7:30 AM – 7:00 PM
  - Cold Brew Happy Hour: Daily, 2:00 PM – 4:00 PM
- Signature Menu & Pricing:
  1. The Chicory Velvet Cold Brew — $5.75 (16 oz) / $6.50 (20 oz) Iced. Slow-steeped dark roast infused with roasted chicory root and topped with velvety brown sugar oat foam.
  2. Roasted Banana & Toasted Pecan Cortado — $5.25 (6 oz Hot). Double shot of espresso cut with steamed pecan milk, house roasted banana syrup, and a dusting of cinnamon. (Contains tree nuts; dairy-free).
  3. Pandan Matcha Cloud Latte — $6.25 (16 oz Iced • Plant-Based / Dairy-Free). Ceremonial Japanese matcha layered over pandan-infused coconut milk with vanilla sea salt cream.
  4. The “Morning Rush” Spiced Mocha Croissant Box — $8.50 (Pastry + 12 oz Coffee). Warm dark-chocolate and espresso-glazed croissant paired with a 12 oz house drip coffee or cold brew.
  5. Brown Butter Toffee Shakerato — $5.50 (10 oz Chilled • Dairy or Oat Milk). Double-shot espresso shaken over ice with house caramelized brown butter toffee syrup until frothy and chilled, finished with flaky sea salt.
- Pickup Notes: Customers can queue a pickup note through this chat; orders are typically ready in 6–8 minutes and paid at the counter upon arrival.`;

const chatForm = document.getElementById("chat-form");
const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");

function addMessage(sender, text) {
  const bubble = document.createElement("div");

  if (sender === "you") {
    bubble.className = "ml-auto max-w-[80%] rounded-lg bg-amber-700 p-3 text-sm text-white dark:bg-amber-600";
    bubble.textContent = text;
  } else {
    bubble.className = "mr-auto max-w-[80%] rounded-lg bg-stone-100 p-3 text-sm text-stone-800 dark:bg-stone-800 dark:text-stone-200";
    const label = document.createElement("strong");
    label.className = "font-semibold text-amber-800 dark:text-amber-400";
    label.textContent = "Barista: ";
    bubble.appendChild(label);
    bubble.appendChild(document.createTextNode(text));
  }

  messages.appendChild(bubble);
}

async function askUs(event) {
  if (event) {
    event.preventDefault();
  }

  const question = questionBox.value.trim();

  if (question === "") {
    statusText.textContent = "Type a question first...";
    return;
  }

  addMessage("you", question);
  questionBox.value = "";
  statusText.textContent = "Thinking...";
  askButton.disabled = true;

  try {
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ system: systemPrompt, message: question }),
    });

    const data = await response.json();

    if (!response.ok) {
      statusText.textContent = `Something went wrong: ${data.error || "Unable to get reply."}`;
      return;
    }

    statusText.textContent = "";
    addMessage("bot", data.reply);
  } catch (error) {
    statusText.textContent =
      "Our Barista is currently busy. Try again in another minute or so. Feel free to call the coffee shop.";
  } finally {
    askButton.disabled = false;
    questionBox.focus();
  }
}

if (chatForm) {
  chatForm.addEventListener("submit", askUs);
} else if (askButton) {
  askButton.addEventListener("click", askUs);
}

// --- Products Menu ---
const products = [
  {
    name: "The Chicory Velvet Cold Brew",
    basePrice: 5.75,
    priceDisplay: "$5.75 (16 oz) / $6.50 (20 oz)",
    serving: "16 oz or 20 oz Iced",
    description:
      "Slow-steeped dark roast infused with roasted chicory root and topped with velvety brown sugar oat foam.",
    tags: ["Best Seller", "Dairy-Free"],
  },
  {
    name: "Roasted Banana & Toasted Pecan Cortado",
    basePrice: 5.25,
    priceDisplay: "$5.25",
    serving: "6 oz Hot",
    description:
      "Double shot of espresso cut with steamed pecan milk, house roasted banana syrup, and a dusting of cinnamon.",
    tags: ["Dairy-Free", "Contains Tree Nuts"],
  },
  {
    name: "Pandan Matcha Cloud Latte",
    basePrice: 6.25,
    priceDisplay: "$6.25",
    serving: "16 oz Iced • Plant-Based",
    description:
      "Ceremonial Japanese matcha layered over pandan-infused coconut milk with vanilla sea salt cream.",
    tags: ["Barista's Pick", "Dairy-Free"],
  },
  {
    name: "The “Morning Rush” Spiced Mocha Croissant Box",
    basePrice: 8.5,
    priceDisplay: "$8.50",
    serving: "Pastry + 12 oz Coffee",
    description:
      "Warm dark-chocolate and espresso-glazed croissant paired with a 12 oz house drip coffee or cold brew.",
    tags: ["Perfect Duo"],
  },
  {
    name: "Brown Butter Toffee Shakerato",
    basePrice: 5.5,
    priceDisplay: "$5.50",
    serving: "10 oz Chilled • Dairy or Oat Milk",
    description:
      "Double-shot espresso shaken over ice with house caramelized brown butter toffee syrup until frothy and chilled, finished with flaky sea salt.",
    tags: ["House Special"],
  },
];

const productGrid = document.getElementById("product-grid");

function showProducts(list) {
  if (!productGrid) return;
  productGrid.innerHTML = "";

  list.forEach((product) => {
    const card = document.createElement("article");
    card.className = "flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 shadow-sm transition-colors dark:border-stone-800 dark:bg-stone-900";

    const content = document.createElement("div");

    if (Array.isArray(product.tags) && product.tags.length > 0) {
      const tags = document.createElement("div");
      tags.className = "mb-3 flex flex-wrap gap-2";

      product.tags.forEach((tag) => {
        const tagElement = document.createElement("span");
        tagElement.className = "rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300";
        tagElement.textContent = tag;
        tags.appendChild(tagElement);
      });

      content.appendChild(tags);
    }

    const name = document.createElement("h3");
    name.className = "mb-1 text-lg font-bold text-stone-900 dark:text-white";
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "mb-1 text-sm font-semibold text-amber-700 dark:text-amber-400";
    price.textContent = product.priceDisplay;

    const serving = document.createElement("p");
    serving.className = "mb-3 text-xs font-medium text-stone-500 dark:text-stone-400";
    serving.textContent = product.serving;

    const description = document.createElement("p");
    description.className = "text-sm leading-relaxed text-stone-600 dark:text-stone-300";
    description.textContent = product.description;

    content.appendChild(name);
    content.appendChild(price);
    content.appendChild(serving);
    content.appendChild(description);

    card.appendChild(content);
    productGrid.appendChild(card);
  });
}

showProducts(products);
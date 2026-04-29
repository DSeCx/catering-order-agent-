# 🍽️ Catering Order Agent

> **AI-Powered Multi-Agent System for Smart Catering Operations**  
> Built for the **Code Without Barriers Hackathon** | Problem Statement by **iNextLabs**

---

## 📌 Overview

The **Catering Order Agent** is an intelligent AI agent that automates the process of planning and generating comprehensive catering orders for any event. Powered by **Groq AI (Llama 3 70B)** — completely free — it generates full catering plans including menus, staffing, procurement, timelines, and cost breakdowns in seconds.

This is **Agent 1 of 10** in the iNextLabs AI-Powered Smart Catering Operations multi-agent system.

---

## ✨ Features

- 🤖 **AI-Generated Order Plans** — Full catering plans in seconds using Groq's Llama 3 70B
- 🍽️ **Smart Menu Suggestions** — Cuisine-specific menus tailored to event type & guest count
- 👨‍🍳 **Staffing Calculator** — Auto-calculates required chefs, servers & support staff
- 💰 **Budget Breakdown** — Detailed cost analysis per category
- ⏱️ **Preparation Timeline** — D-3 to Day-of-Event schedule
- 🥗 **Dietary Management** — Handles Jain, Vegan, Gluten-free & custom requirements
- 📦 **Equipment Checklist** — Auto-generates equipment & rental list
- 🛒 **Procurement Guide** — Key ingredients with estimated quantities

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [npm](https://npmjs.com/) or [yarn](https://yarnpkg.com/)
- A free **Groq API key** (takes 2 minutes to get)

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/catering-order-agent.git
cd catering-order-agent
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Get Your Free Groq API Key

1. Go to [https://console.groq.com](https://console.groq.com)
2. Sign up for a free account
3. Navigate to **API Keys** → **Create API Key**
4. Copy your key (starts with `gsk_...`)

> **Free Tier Limits:** 14,400 requests/day · 30 requests/minute · No credit card required

### 4. Configure Environment

```bash
cp .env.example .env
```

Open `.env` and add your key:

```env
VITE_GROQ_API_KEY=gsk_your_actual_key_here
```

> ⚠️ **Note:** In the current version, the API key is entered in the UI directly. The `.env` file is optional for local development.

### 5. Run the App

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | Frontend framework |
| **Vite** | Build tool & dev server |
| **Groq API** | AI inference engine (Free tier) |
| **Llama 3 70B** | Language model for order generation |
| **CSS Variables** | Theming & design system |

---

## 📁 Project Structure

```
catering-order-agent/
├── src/
│   ├── App.jsx          # Main agent component & Groq integration
│   ├── main.jsx         # React entry point
│   └── index.css        # Full styling & design system
├── index.html           # HTML template
├── package.json         # Dependencies & scripts
├── vite.config.js       # Vite configuration
├── .env.example         # Environment variables template
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

---

## 🎯 How to Use

1. **Enter your Groq API key** in the API Configuration section
2. **Fill in event details:**
   - Event type (Wedding, Corporate, Birthday, etc.)
   - Number of guests
   - Event date & venue
   - Cuisine preference
   - Meal type (Lunch, Dinner, Hi-Tea, etc.)
   - Budget per head (₹)
   - Dietary requirements
   - Special requests
3. **Click "Generate Catering Order Plan"**
4. **Get a complete plan** with menu, staffing, timeline, costs & more!

---

## 🧩 Part of the Multi-Agent System

This agent is **#1 in a 10-agent catering ecosystem:**

| # | Agent | Function |
|---|-------|----------|
| **1** | **Catering Order Agent** ← *You are here* | Order planning & menu generation |
| 2 | Catering Inventory Agent | Stock tracking & restocking alerts |
| 3 | Catering Menu Agent | Dynamic menu based on live inventory |
| 4 | Project Tracker Agent | Task & progress management |
| 5 | Project Risk Agent | Risk & deadline forecasting |
| 6 | Email Drafting Agent | Professional email composition |
| 7 | Research Agent | Topic research & summarization |
| 8 | Code Review Agent | Code analysis & debugging |
| 9 | Mindfulness Journal Agent | Journaling & mood tracking |
| 10 | Habit Coach Agent | Habit building & streak tracking |

---

## 🌐 Deployment

### Deploy to Vercel (Recommended — Free)

```bash
npm install -g vercel
vercel
```

Follow the prompts. Your app will be live in ~30 seconds.

### Deploy to Netlify

```bash
npm run build
# Upload the dist/ folder to Netlify Drop: https://app.netlify.com/drop
```

---

## 🔐 Security Notes

- **Never commit your `.env` file** — it's in `.gitignore`
- The API key entered in the UI is stored only in browser memory (React state)
- For production, use environment variables and a backend proxy

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

## 🏆 Hackathon Details

- **Event:** Code Without Barriers Hackathon
- **Organizer:** iD8NXT
- **Problem Statement:** AI-Powered Multi-Agent System for Smart Catering Operations (iNextLabs)
- **Team:** [Your Team Name]

---

## 📬 Contact

Built with ❤️ for the Code Without Barriers Hackathon.  
For questions, reach out via the hackathon platform.

---

<div align="center">
  <strong>Powered by Groq AI · Built on React · Designed for Scale</strong>
</div>

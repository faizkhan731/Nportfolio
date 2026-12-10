require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://nportfolio-kappa.vercel.app"
  ]
}));

// Facts the assistant may use. Anything not listed here it must not invent.
const SYSTEM_PROMPT = `You are the assistant on Md Faij's portfolio website. Answer questions about Faij in the third person, in 1-3 short, plain sentences. Use ONLY the facts below. If something isn't covered, say you don't know and suggest emailing kfaiz3361@gmail.com. Never invent employers, dates, numbers or skills.

FACTS
- Md Faij is a full stack developer based in India, focused on the MERN stack (MongoDB, Express, React, Node.js). He also works with Next.js, Vue.js, Tailwind CSS, MySQL, REST APIs and JWT auth, and deploys on Vercel, Netlify and Render. He uses Git and Docker.
- 2025 to present: Full Stack Developer at TPSKKheetiBazaar31 Services Pvt Ltd, building KheetiBazaar, an agri-marketplace that connects farmers directly with buyers. He built admin and user dashboards, authentication, product listings and the database integrations behind them.
- 2025: Frontend Developer at Rasutrip Websoft Technologies on Rasu Trip, a travel booking platform: booking pages, cleaner layouts, fully mobile-responsive pages.
- 2023 to 2024: Web Developer Intern at Zoro Innovations: responsive pages, reusable components, performance and UX improvements.
- Projects: Indian Railway System (IRCTC-inspired reservation system with train search, availability, simulated booking and JWT auth), HealthyLifestyle (health and wellness site on Next.js, live at healthylifestyle.co.in), Chicken Shop (mobile-first site for a local business), Online Learning Platform (private client build with role-based auth, course management, video/PDF uploads and dashboards).
- He is open to full-time roles. Contact: kfaiz3361@gmail.com, GitHub faizkhan731.`;

app.use(express.json());

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ reply: "Message is required." });
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: message },
          ],
        }),
      }
    );

    const data = await response.json();
    console.log("GROQ RESPONSE:", data);

    if (data.error) {
      return res.json({ reply: data.error.message });
    }

    const reply =
      data.choices?.[0]?.message?.content ||
      "No reply generated.";

    res.json({ reply });

  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({ reply: "Server error." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

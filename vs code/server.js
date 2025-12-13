// server.js
import express from "express";
import fetch from "node-fetch"; // for API requests
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Your OpenRouter API key
const OPENROUTER_API_KEY = "rqsty-sk-ENkWyU0DTKOlkTKCZ64ZGQ6rrwcTR/skuSGzytZZMJC0xMRHzkOk2xnUhjS97fjDuaFwSf82K2osVGP1Wb/BY+jmIFm6s9zDkoVavlBx3Qg=";

app.post("/api/ai", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) return res.status(400).json({ error: "Message is required" });

    // Call OpenRouter API
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini", // You can also use "gpt-4o" for better answers
        messages: [{ role: "user", content: message }]
      })
    });

    const data = await response.json();
    const aiReply = data?.choices?.[0]?.message?.content || "Microswab AI could not respond";
    res.json({ reply: aiReply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ reply: "Microswab AI could not respond" });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

const express = require("express");
const router = express.Router();

router.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a message.",
      });
    }

    if (
      !process.env.NUGEN_API_KEY ||
      !process.env.NUGEN_MODEL_ID ||
      !process.env.NUGEN_ENDPOINT
    ) {
      return res.status(500).json({
        success: false,
        message: "Nugen configuration is missing.",
      });
    }

    const response = await fetch(process.env.NUGEN_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.NUGEN_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.NUGEN_MODEL_ID,
        messages: [
          {
            role: "system",
            content:
              "You are the CAIRS AI Assistant. Help users understand accident alerts, sensor readings and emergency preparedness. Give clear, safe and practical information. Do not claim to contact emergency services or dispatch rescue teams. For immediate danger, advise users to contact local emergency services.",
          },
          {
            role: "user",
            content: message.trim(),
          },
        ],
        max_tokens: 500,
        temperature: 0.7,
        stream: false,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Nugen API Error:", data);

      return res.status(response.status).json({
        success: false,
        message: "Nugen AI request failed.",
      });
    }

    const answer = data.choices?.[0]?.message?.content;

    if (!answer) {
      return res.status(502).json({
        success: false,
        message: "No response received from AI.",
      });
    }

    res.json({
      success: true,
      reply: answer,
      confidence_score: data.confidence_score ?? null,
    });
  } catch (error) {
    console.error("AI Route Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to connect to AI service.",
    });
  }
});

module.exports = router;

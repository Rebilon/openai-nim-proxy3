import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.post("/v1/chat/completions", async (req, res) => {
  try {
    const response = await fetch(
      "https://integrate.api.nvidia.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": "Bearer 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",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "deepseek-ai/deepseek-v3.1-terminus",
          messages: req.body.messages
        })
      }
    );

    const data = await response.json();

    res.json({
      choices: [
        {
          message: {
            role: "assistant",
            content: data.choices?.[0]?.message?.content || "No reply"
          }
        }
      ]
    });
  } catch (err) {
    res.json({ error: err.toString() });
  }
});

app.listen(10000, () => console.log("Server running"));

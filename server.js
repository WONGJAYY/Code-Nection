// server.js
const express = require('express');
const cors = require('cors');
const fs = require('fs-extra');
const { OpenAI } = require('openai');

const app = express();
app.use(cors());
app.use(express.json());
const openai = new OpenAI({
  apiKey: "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",
});

app.post('/api/summarize', async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'No text provided' });
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: `Summarize this documentation:\n${text}` }],
      max_tokens: 200,
    });
    res.json({ summary: response.choices[0].message.content.trim() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
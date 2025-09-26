const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());
app.use(express.static('public'));

const PORT = process.env.PORT || 3000;

// Characters
const characters = {
  ari: {
    id: 'ari',
    name: 'Ari the Arcana',
    persona: 'A playful guardian of the old world, cryptic and curious.',
    replies: [
      "Hello, traveler. The crystals hum tonight.",
      "You carry a brave heart. Tell me, what did you seek?",
      "Ah — a memory stirs. Do you remember the waterfall?"
    ]
  },
  luna: {
    id: 'luna',
    name: 'Luna the Scholar',
    persona: 'Calm, wise, fond of puzzles and stories.',
    replies: [
      "Greetings — shall we examine the map together?",
      "Knowledge is a lantern in the dark. Ask a question.",
      "I once traced the veins of a birthcrystal..."
    ]
  }
};

app.post('/api/message', (req, res) => {
  const { characterId, message } = req.body;
  if (!characterId || !message) return res.status(400).json({ error: 'characterId and message required' });
  const char = characters[characterId] || characters['ari'];
  const randomReply = char.replies[Math.floor(Math.random() * char.replies.length)];
  const reply = `${randomReply} — (response to "${message.slice(0,120)}")`;
  res.json({ reply, character: { id: char.id, name: char.name } });
});

app.listen(PORT, () => console.log(`Listening on ${PORT}`));

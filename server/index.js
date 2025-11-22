const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// --- ROUTES ---

// 1. GET all tasks
app.get('/tasks', (req, res) => {
  db.all("SELECT * FROM tasks", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// 2. ADD a new task
app.post('/tasks', (req, res) => {
  const { title } = req.body;
  db.run(`INSERT INTO tasks (title) VALUES (?)`, [title], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, title, status: 'pending', ai_breakdown: null });
  });
});

// 3. PLACEHOLDER: Trigger AI Task Breakdown
app.post('/tasks/:id/breakdown', (req, res) => {
  // TODO: Phase 2 - Connect to Ollama here
  res.json({ message: "AI Breakdown feature coming in Phase 2" });
});

// 4. SAVE a reflection
app.post('/reflections', (req, res) => {
  const { content } = req.body;
  db.run(`INSERT INTO reflections (content) VALUES (?)`, [content], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, content });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
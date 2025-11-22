const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./local_data.db');

db.serialize(() => {
  // Create Tasks Table
  db.run(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    status TEXT DEFAULT 'pending',
    ai_breakdown TEXT -- We will store the JSON string of steps here later
  )`);

  // Create Reflections Table
  db.run(`CREATE TABLE IF NOT EXISTS reflections (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content TEXT,
    ai_summary TEXT, -- Placeholder for future AI summary
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

module.exports = db;
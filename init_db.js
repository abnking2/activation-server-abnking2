// init_db.js
const Database = require('better-sqlite3');
const db = new Database('keys.db');

db.prepare(`
CREATE TABLE IF NOT EXISTS keys (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  key TEXT UNIQUE,
  hwid TEXT,
  remaining_uses INTEGER
)
`).run();

console.log("✅ Database initialized: table 'keys' is ready.");

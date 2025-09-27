// disable_key.js
const Database = require('better-sqlite3');
const db = new Database('keys.db');

const key = process.argv[2];
if (!key) { console.log('Usage: node disable_key.js <KEY>'); process.exit(1); }

const row = db.prepare('SELECT * FROM keys WHERE key = ?').get(key);
if (!row) { console.log('Key not found'); process.exit(1); }

db.prepare('UPDATE keys SET used = 1, used_by_hwid = NULL, used_at = CURRENT_TIMESTAMP WHERE id = ?').run(row.id);
db.prepare('DELETE FROM key_hwids WHERE key_id = ?').run(row.id);
console.log('Key disabled:', key);

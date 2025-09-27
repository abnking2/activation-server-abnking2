// revoke_hwid.js
const Database = require('better-sqlite3');
const db = new Database('keys.db');

const key = process.argv[2];
const hwid = process.argv[3];

if (!key || !hwid) {
  console.log('Usage: node revoke_hwid.js <KEY> <HWID>');
  process.exit(1);
}

const row = db.prepare('SELECT * FROM keys WHERE key = ?').get(key);
if (!row) { console.log('Key not found:', key); process.exit(1); }

const kh = db.prepare('SELECT * FROM key_hwids WHERE key_id = ? AND hwid = ?').get(row.id, hwid);
if (!kh) { console.log('No HWID entry found for this key.'); process.exit(1); }

// Delete hwid and reset used flags
const tx = db.transaction(() => {
  db.prepare('DELETE FROM key_hwids WHERE id = ?').run(kh.id);
  db.prepare('UPDATE keys SET used = 0, used_by_hwid = NULL, used_at = NULL WHERE id = ?').run(row.id);
});
tx();

console.log(`Revoked hwid ${hwid} from key ${key} — key is reusable now.`);

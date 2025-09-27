// migrate_single_use.js
const Database = require('better-sqlite3');
const db = new Database('keys.db');

try {
  db.exec(`
    ALTER TABLE keys ADD COLUMN used INTEGER DEFAULT 0;
    ALTER TABLE keys ADD COLUMN used_by_hwid TEXT DEFAULT NULL;
    ALTER TABLE keys ADD COLUMN used_at DATETIME DEFAULT NULL;
  `);
  console.log('Migration executed (columns added or already exist).');
} catch (e) {
  console.log('Migration error (likely columns already exist):', e.message);
}

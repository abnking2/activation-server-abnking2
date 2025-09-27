// generate_to_db.js
const fs = require('fs');
const crypto = require('crypto');
const Database = require('better-sqlite3');
const db = new Database('keys.db');

const count = parseInt(process.argv[2] || "50", 10); // الافتراضي 50

function createKey() {
  return 'K-' + crypto.randomBytes(8).toString('hex').toUpperCase();
}

const insert = db.prepare('INSERT INTO keys (key, remaining_uses) VALUES (?, ?)');
let out = [];
for (let i = 0; i < count; i++) {
  let k = createKey();
  try {
    insert.run(k, 10); // كل مفتاح مبدأياً 10 استعمالات
    out.push(k);
  } catch (e) {
    i--; // لو صار تصادم خلّ السكربت يعيد المحاولة
  }
}

// لو تريد قائمة المفاتيح في CSV أيضاً، نُلحِقها أو ننشئ ملف جديد
try {
  fs.appendFileSync('keys_list.csv', out.join('\n') + '\n', 'utf8');
} catch(e) {}

console.log(`✅ Added ${out.length} keys to keys.db and appended to keys_list.csv`);

const express = require("express");
const bodyParser = require("body-parser");
const Database = require("better-sqlite3");
const crypto = require("crypto");
const fs = require("fs");

const db = new Database("keys.db");

// تأكد أن العمود موجود (used + used_by_hwid + remaining_uses)
db.exec(`
  CREATE TABLE IF NOT EXISTS keys (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key TEXT UNIQUE,
    remaining_uses INTEGER DEFAULT 1,
    used INTEGER DEFAULT 0,
    used_by_hwid TEXT
  );
`);

const app = express();
app.use(bodyParser.json());

// تحميل المفتاح الخاص لتوقيع الرخص
const privateKey = fs.readFileSync("private.pem", "utf8");

// تفعيل مفتاح
app.post("/activate", (req, res) => {
  const { key, hwid } = req.body;
  if (!key || !hwid) {
    return res.json({ success: false, msg: "missing_params" });
  }

  const row = db.prepare("SELECT * FROM keys WHERE key = ?").get(key);
  if (!row) {
    return res.json({ success: false, msg: "not_found" });
  }

  // إذا المفتاح مُعطل أو مستخدم سابقاً
  if (row.used) {
    return res.json({ success: false, msg: "key_already_used" });
  }

  // علم المفتاح أنه مستخدم، واحفظ HWID
  db.prepare("UPDATE keys SET used = 1, used_by_hwid = ? WHERE key = ?").run(hwid, key);

  const payload = { key, hwid, issued: new Date().toISOString() };
  const signature = crypto.sign("sha256", Buffer.from(JSON.stringify(payload)), privateKey).toString("base64");

  return res.json({
    success: true,
    msg: "activated",
    license: {
      payload,
      signature
    }
  });
});

// تشغيل السيرفر
app.listen(3000, () => {
  console.log("✅ Activation server running at http://localhost:3000");
});

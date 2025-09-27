// generate_keys.js
const fs = require("fs");
const crypto = require("crypto");

function generateKey() {
  return crypto.randomBytes(16).toString("hex"); // يولد مفتاح 32 خانة
}

let keys = [];
for (let i = 0; i < 50; i++) {   // هنا نولد 10 مفاتيح (تقدر تغير العدد)
  keys.push(generateKey());
}

fs.writeFileSync("keys_list.csv", keys.join("\n"), "utf8");
console.log("✅ تم توليد المفاتيح بنجاح! شوف ملف keys_list.csv");

const Database = require("better-sqlite3");
const db = new Database("keys.db");

const rows = db.prepare("SELECT * FROM keys").all();
console.log(rows);

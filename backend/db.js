const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./orders.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    glovo_id TEXT,
    customer_name TEXT,
    address TEXT,
    items TEXT,
    status TEXT
  )`);
});

module.exports = db;
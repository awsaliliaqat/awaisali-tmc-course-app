// SQLite connection for your app.
//
// You don't need to change this file. Use the exported `db` to talk to the
// database, e.g.:
//    db.exec("CREATE TABLE IF NOT EXISTS users (...)");
//    db.prepare("INSERT INTO users (username) VALUES (?)").run(name);
//    const row = db.prepare("SELECT * FROM users WHERE id = ?").get(id);
//
// It prefers better-sqlite3 (fast, installed on the course server) and falls
// back to Node's built-in node:sqlite so it also works on machines without a
// C++ compiler. Both share the same prepare/run/get/all/exec API.

const fs = require("node:fs");
const path = require("node:path");

// The database file lives in data/ (git-ignored so it isn't committed).
const dataDir = path.join(__dirname, "data");
fs.mkdirSync(dataDir, { recursive: true });
const dbFile = path.join(dataDir, "app.sqlite");

let db;
try {
  const Database = require("better-sqlite3");
  db = new Database(dbFile);
  console.log("[db] using better-sqlite3");
} catch {
  const { DatabaseSync } = require("node:sqlite");
  db = new DatabaseSync(dbFile);
  console.log("[db] using node:sqlite (built-in)");
}

module.exports = db;

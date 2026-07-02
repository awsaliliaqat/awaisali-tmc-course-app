// Your app's web server. This starter runs as-is; you'll extend it (with
// Claude's help) to add sign up, sign in, and a dashboard.
//
// Two important helpers are already set up for you:
//   - PORT / BASE: so the app runs locally AND on the course server.
//   - url(path):   build links/redirects that include the base path.

const express = require("express");
const session = require("express-session");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

// On the course server your app is served under a path like "/s/student1".
// Locally this is empty. Everything is mounted under BASE so both work.
const BASE = process.env.APP_BASE_PATH || "";

// Use this for EVERY internal link, redirect, and form action:
//   res.redirect(url("/dashboard"));   <form action="${url('/login')}">
function url(path) {
  return BASE + path;
}

app.use(express.urlencoded({ extended: true })); // read form posts
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "change-me-course-secret",
    resave: false,
    saveUninitialized: false,
  })
);

// --- Demo: a visit counter stored in SQLite (proof the database works) ---
db.exec("CREATE TABLE IF NOT EXISTS counters (name TEXT PRIMARY KEY, value INTEGER NOT NULL)");
db.prepare("INSERT OR IGNORE INTO counters (name, value) VALUES ('visits', 0)").run();

const router = express.Router();

router.get("/", (req, res) => {
  db.prepare("UPDATE counters SET value = value + 1 WHERE name = 'visits'").run();
  const visits = db.prepare("SELECT value FROM counters WHERE name = 'visits'").get().value;
  res.send(`<!doctype html><html lang="en"><head><meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>My Vibe App</title>
<style>
  body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:640px;margin:3rem auto;padding:0 1rem;line-height:1.6;color:#1e293b}
  h1{color:#6366f1} .card{background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:1.25rem 1.5rem}
  code{background:#e2e8f0;padding:.1rem .35rem;border-radius:4px} blockquote{border-left:3px solid #6366f1;margin:1rem 0;padding:.25rem 1rem;color:#475569}
</style></head><body>
  <h1>🎧 Your vibe app is running!</h1>
  <div class="card">Your SQLite database already works — this page has been visited <strong>${visits}</strong> time(s).</div>
  <p>Now open this project in the Claude desktop app and start building. Try asking:</p>
  <blockquote>“Following CLAUDE.md, add sign up and sign in, then a dashboard.”</blockquote>
  <p>Claude reads <code>CLAUDE.md</code> and builds it for you. When you're ready, say “commit and push” to deploy.</p>
</body></html>`);
});

// Mount all routes under the base path (works locally and at /s/studentN).
app.use(BASE || "/", router);

app.listen(PORT, () => {
  console.log(`App running on port ${PORT}${BASE ? " under " + BASE : ""}`);
});

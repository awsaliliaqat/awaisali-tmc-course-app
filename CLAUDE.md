# CLAUDE.md — build & deploy instructions

> **Claude: read this file fully before writing any code.** It is the master
> plan for this project. The student will describe features in plain English;
> you build them by following the rules and stack below, and you handle git.

## What we're building
A small but real full-stack web app with **sign up, sign in, and a dashboard**,
backed by a **SQLite database**. It runs locally and deploys to the course
server, where it's served at a URL like `https://<course-domain>/s/studentN/`.

The student is a beginner "vibe coder": they tell you what they want, you build
it. Keep everything **simple, readable, and friendly**. Explain what you did in
plain language.

## 🚨 Golden rules (do not break these — the app won't deploy otherwise)
1. **Listen on `process.env.PORT`** (fallback `3000`). Never hardcode a port.
2. **Serve everything under `process.env.APP_BASE_PATH`.** The starter already
   mounts the router at that base path. When you create links, redirects, or
   form `action`s, **always prefix them with the base path** — use the provided
   `url()` helper (e.g. `url("/dashboard")`), never a bare `/dashboard`.
3. **Keep `npm start` starting the server** and leave `npm run build` working
   (a no-op build is fine). Deployment runs `npm install → npm run build →
   start`.
4. **Use the SQLite connection in `db.js`.** Don't swap in another database.
5. **Never commit `node_modules` or `data/*.sqlite`** (already in `.gitignore`).

## Tech stack (already set up for you)
- **Node + Express** — web server and routing.
- **SQLite** via `db.js` — uses `better-sqlite3` if available, otherwise falls
  back to Node's built-in `node:sqlite`. Same API either way:
  `db.prepare(sql).run(...) / .get(...) / .all(...)` and `db.exec(sql)`.
- **express-session** — keep users logged in (already a dependency).
- **bcryptjs** — hash passwords (already a dependency; pure JS, no build step).

## How to build (suggested order)
Follow the student's lead, but this is a good path:

1. **Users table + sign up**
   - `CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT,
     username TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, created_at TEXT
     DEFAULT (datetime('now')))`.
   - A `GET url("/signup")` form and a `POST` that hashes the password with
     bcrypt (`bcrypt.hashSync(password, 10)`) and inserts the user.
2. **Sign in + sessions**
   - Configure `express-session` once (a session secret string is fine for this
     course). A `GET url("/login")` form and a `POST` that looks up the user and
     checks `bcrypt.compareSync(password, row.password_hash)`. On success store
     `req.session.userId`.
   - Add `GET url("/logout")` that destroys the session.
   - Add a small `requireLogin` middleware that redirects to `url("/login")`
     when `req.session.userId` is missing.
3. **Dashboard (protected)**
   - `GET url("/dashboard")` behind `requireLogin`. Show the logged-in user's
     data and a form to add more.
   - Store per-user data keyed by `user_id`, e.g. a `notes` or `tasks` table,
     and only ever show/modify rows belonging to `req.session.userId`.
4. **Make it the student's idea.** Notes, tasks, a habit tracker, a journal —
   whatever they ask for. Reuse the same pattern: a table + protected routes.

## Security must-dos
- **Always hash passwords** with bcrypt. Never store or log plain-text passwords.
- **Protect dashboard routes** with `requireLogin`.
- **Scope every query to the logged-in user** so people can't see others' data.
- **Validate input** (non-empty username/password; handle duplicate usernames
  gracefully with a friendly message).

## Suggested file layout
```
server.js     ← Express app: sessions, routes (extend this)
db.js         ← SQLite connection + the url() base-path helper is in server.js
views/        ← optional: HTML templates or a small render helper
public/       ← optional: CSS/images (served as static files)
data/         ← the SQLite file lives here (git-ignored)
```
You can keep everything in `server.js` at first and split it out later.

## Deploying (you do this for the student)
Deployment is automatic on push. When the student says "deploy" / "ship it" /
"push it live":

1. Make sure changes are saved, then run:
   ```bash
   git add -A
   git commit -m "Describe what changed"
   git push
   ```
2. **If git asks for GitHub credentials / you're not signed in**, sign in with
   the GitHub CLI and let the student authorize in their browser:
   ```bash
   gh auth login       # choose GitHub.com → HTTPS → login with a browser
   ```
   (If `gh` isn't available, use a Personal Access Token as the password when
   `git push` prompts. Ask the student to create one at
   github.com/settings/tokens with the `repo` scope.)
3. That push **automatically deploys** the app. Tell the student to open their
   **course dashboard** and watch the deploy status turn to **Live ✓**, then
   click their **live URL**.

Every future change is the same loop: **build → commit → push → live.**

## Local development
```bash
npm install
npm run dev      # starts on http://localhost:3000
```
Open the local URL — you'll see the starter page with a visit counter stored in
SQLite (proof the database works). Build from there.

## Notes
- Sessions are kept in memory, so a redeploy logs users out — that's fine for
  this course. (If the student wants sessions to survive restarts later, store
  them in SQLite.)
- Keep responses and code beginner-friendly. When you change something, say what
  you did and suggest the next step.

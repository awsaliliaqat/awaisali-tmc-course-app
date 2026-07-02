# My Vibe App 🎧

You're a **vibe coder**: you describe what you want, and **Claude builds it**.
By the end you'll have a real app with **sign up, sign in, and a dashboard**,
backed by a **SQLite database** — live on the internet.

You barely touch the code yourself. You talk to Claude, and Claude also handles
saving and deploying (git commit + push).

## Run it on your computer
1. Open this project in the **Claude desktop app**.
2. In the terminal:
   ```bash
   npm install
   npm run dev
   ```
3. Open **http://localhost:3000** — you'll see a page with a visit counter
   stored in SQLite (your database already works!).

## Build it by prompting Claude
Claude already knows the plan — it's in [`CLAUDE.md`](CLAUDE.md). Just describe
what you want. Example prompts:

- “Read CLAUDE.md, then add sign up and sign in that store users in SQLite.”
- “Add a dashboard only logged-in users can see, where I can add and list notes.”
- “Turn the dashboard into a habit tracker I can check off each day.”
- “Make it look nicer — friendly colors and rounded cards.”

If something looks wrong, just say what you see and ask Claude to fix it.

## Put it online
When you're happy, say:

> “Commit and push to GitHub.”

Claude commits and pushes for you — and that **automatically deploys** your app.
Then open your **course dashboard**, wait for **Live ✓**, and click your live
link. Share it with a friend!

Every change after that is the same: **describe → build → push → live.**

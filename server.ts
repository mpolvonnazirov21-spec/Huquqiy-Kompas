import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database("forum.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS topics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    topic_id INTEGER NOT NULL,
    author TEXT NOT NULL,
    content TEXT NOT NULL,
    is_expert INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (topic_id) REFERENCES topics(id)
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/topics", (req, res) => {
    const topics = db.prepare("SELECT * FROM topics ORDER BY created_at DESC").all();
    res.json(topics);
  });

  app.post("/api/topics", (req, res) => {
    const { title, author, content } = req.body;
    const info = db.prepare("INSERT INTO topics (title, author, content) VALUES (?, ?, ?)").run(title, author, content);
    res.json({ id: info.lastInsertRowid });
  });

  app.get("/api/topics/:id/comments", (req, res) => {
    const comments = db.prepare("SELECT * FROM comments WHERE topic_id = ? ORDER BY created_at ASC").all(req.params.id);
    res.json(comments);
  });

  app.post("/api/topics/:id/comments", (req, res) => {
    const { author, content, is_expert } = req.body;
    const info = db.prepare("INSERT INTO comments (topic_id, author, content, is_expert) VALUES (?, ?, ?, ?)").run(req.params.id, author, content, is_expert ? 1 : 0);
    res.json({ id: info.lastInsertRowid });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

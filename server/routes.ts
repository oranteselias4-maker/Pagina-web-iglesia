import { Router, Request, Response } from "express";
import db from "./db.js";
import crypto from "crypto";

const router = Router();

// Middleware para verificar autenticación
const verifyAuth = (req: Request, res: Response, next: Function) => {
  const token = req.headers.authorization?.split(" ")[1];
  
  if (!token) {
    return res.status(401).json({ error: "No token provided" });
  }

  // Verificar token (en este caso, usamos un token simple basado en el username)
  // En producción, deberías usar JWT
  try {
    const decoded = JSON.parse(Buffer.from(token, "base64").toString());
    (req as any).user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid token" });
  }
};

// Ruta de login
router.post("/api/login", (req: Request, res: Response) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password required" });
  }

  try {
    const user = db.prepare("SELECT * FROM users WHERE username = ?").get(username) as any;

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Verificar contraseña (en este caso, comparación simple)
    if (user.password !== password) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Crear token
    const token = Buffer.from(JSON.stringify({ id: user.id, username: user.username })).toString("base64");

    return res.json({ token, user: { id: user.id, username: user.username } });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

// Ruta para obtener todos los eventos
router.get("/api/events", (_req: Request, res: Response) => {
  try {
    const events = db.prepare("SELECT * FROM events ORDER BY date ASC").all();
    return res.json(events);
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

// Ruta para crear un evento (requiere autenticación)
router.post("/api/events", verifyAuth, (req: Request, res: Response) => {
  const { title, description, date, startTime, endTime } = req.body;

  if (!title || !date || !startTime) {
    return res.status(400).json({ error: "Title, date, and startTime are required" });
  }

  try {
    const now = new Date().toISOString();
    const stmt = db.prepare(`
      INSERT INTO events (title, description, date, startTime, endTime, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(title, description || null, date, startTime, endTime || null, now, now);

    return res.status(201).json({ id: result.lastInsertRowid, title, description, date, startTime, endTime });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

// Ruta para actualizar un evento (requiere autenticación)
router.put("/api/events/:id", verifyAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, description, date, startTime, endTime } = req.body;

  if (!title || !date || !startTime) {
    return res.status(400).json({ error: "Title, date, and startTime are required" });
  }

  try {
    const now = new Date().toISOString();
    const stmt = db.prepare(`
      UPDATE events
      SET title = ?, description = ?, date = ?, startTime = ?, endTime = ?, updatedAt = ?
      WHERE id = ?
    `);

    stmt.run(title, description || null, date, startTime, endTime || null, now, id);

    return res.json({ id, title, description, date, startTime, endTime });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

// Ruta para eliminar un evento (requiere autenticación)
router.delete("/api/events/:id", verifyAuth, (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const stmt = db.prepare("DELETE FROM events WHERE id = ?");
    stmt.run(id);

    return res.json({ success: true });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;

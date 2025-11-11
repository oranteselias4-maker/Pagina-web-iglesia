import db from "./db.js";

// Crear usuario de prueba (username: admin, password: admin)
const stmt = db.prepare("INSERT OR IGNORE INTO users (username, password, createdAt) VALUES (?, ?, ?)");
stmt.run("admin", "admin", new Date().toISOString());

console.log("Base de datos inicializada correctamente");

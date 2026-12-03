const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

// Connexió a la base de dades de la biblioteca
const db = new sqlite3.Database("./library.db", (err) => {
    if (err) console.error(err.message);
    else console.log("✅ Connexió a la base de dades de la biblioteca establerta.");
});

// Crear la taula de llibres
// available: 1 = Disponible, 0 = En préstec
db.run(
    `CREATE TABLE IF NOT EXISTS books (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        isbn TEXT NOT NULL UNIQUE,
        title TEXT NOT NULL,
        available INTEGER NOT NULL DEFAULT 1
    )`
);

// GET /books - Llistar tots els llibres
app.get("/books", (req, res) => {
    db.all("SELECT * FROM books", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// POST /books - Afegir un llibre nou
app.post("/books", (req, res) => {
    const { isbn, title } = req.body;
    if (!isbn || !title) {
        return res.status(400).json({ error: "L'ISBN i el títol són obligatoris." });
    }

    db.run(
        "INSERT INTO books (isbn, title, available) VALUES (?, ?, 1)",
        [isbn, title],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID, isbn, title, available: 1 });
        }
    );
});

// PUT /books/:id - Actualitzar la disponibilitat (1: disponible, 0: prestat)
app.put("/books/:id", (req, res) => {
    const { id } = req.params;
    const { available } = req.body;

    if (available !== 0 && available !== 1) {
        return res.status(400).json({ error: "L'estat 'available' ha de ser 0 o 1." });
    }

    db.run(
        "UPDATE books SET available = ? WHERE id = ?",
        [available, id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Estat del llibre actualitzat." });
        }
    );
});

// DELETE /books/:id - Eliminar un llibre del catàleg
app.delete("/books/:id", (req, res) => {
    const { id } = req.params;
    db.run("DELETE FROM books WHERE id = ?", [id], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Llibre eliminat del catàleg." });
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor de la biblioteca a http://localhost:${PORT}`);
});
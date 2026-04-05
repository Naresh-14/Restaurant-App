const express = require('express');
const cors = require('cors');
const db = require('./database');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// API Routes

// Get Menu Items
app.get('/api/menu', (req, res) => {
    db.all("SELECT * FROM menu", [], (err, rows) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Failed to fetch menu items." });
        }
        res.json(rows);
    });
});

// Book a Reservation
app.post('/api/reservations', (req, res) => {
    const { name, phone, date, time, guests } = req.body;
    if (!name || !phone || !date || !time || !guests) {
        return res.status(400).json({ error: "All fields are required." });
    }

    const stmt = db.prepare("INSERT INTO reservations (name, phone, date, time, guests) VALUES (?, ?, ?, ?, ?)");
    stmt.run(name, phone, date, time, guests, function (err) {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Failed to save reservation." });
        }
        res.status(201).json({ message: "Reservation successful!", id: this.lastID });
    });
    stmt.finalize();
});

// Send Contact Message
app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required." });
    }

    const stmt = db.prepare("INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)");
    stmt.run(name, email, subject, message, function (err) {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Failed to send message." });
        }
        res.status(201).json({ message: "Message sent successfully!", id: this.lastID });
    });
    stmt.finalize();
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

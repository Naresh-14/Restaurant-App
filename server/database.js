const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'restaurant.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    // Menu Table
    db.run(`CREATE TABLE IF NOT EXISTS menu (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        price TEXT NOT NULL,
        description TEXT,
        image TEXT
    )`);

    // Reservations Table
    db.run(`CREATE TABLE IF NOT EXISTS reservations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        phone TEXT NOT NULL,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        guests INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Contact Messages Table
    db.run(`CREATE TABLE IF NOT EXISTS contact_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        subject TEXT,
        message TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Seed Menu Data
    db.get("SELECT COUNT(*) as count FROM menu", (err, row) => {
        if (row && row.count === 0) {
            const menuItems = [
                { name: 'Truffle Mushroom Risotto', category: 'Veg', price: '$24.00', desc: 'Arborio rice with black truffle, wild mushroom and parmesan.', img: 'dish-veg.png' },
                { name: 'Premium Wagyu Steak', category: 'Non-Veg', price: '$45.00', desc: 'Hand-seared Wagyu beef with red wine reduction and seasonal sides.', img: 'dish-nonveg.png' },
                { name: 'Artisan Antipasto', category: 'Starters', price: '$18.00', desc: 'Chef’s selection of artisanal meats, cheeses and olives.', img: 'dish-starter.png' },
                { name: 'Gold Leaf Fondant', category: 'Desserts', price: '$16.00', desc: 'Dark chocolate lava cake with raspberry coulis and gold leaf.', img: 'dish-dessert.png' },
                { name: 'Roasted Root Salad', category: 'Veg', price: '$20.00', desc: 'Herb-roasted seasonal vegetables with citrus vinaigrette.', img: 'dish-veg.png' },
                { name: 'Pacific Grilled Salmon', category: 'Non-Veg', price: '$34.00', desc: 'Wild-caught salmon with lemon butter sauce and microgreens.', img: 'dish-nonveg.png' },
            ];

            const stmt = db.prepare("INSERT INTO menu (name, category, price, description, image) VALUES (?, ?, ?, ?, ?)");
            menuItems.forEach(item => {
                stmt.run(item.name, item.category, item.price, item.desc, item.img);
            });
            stmt.finalize();
            console.log("Menu data seeded successfully.");
        }
    });
});

module.exports = db;

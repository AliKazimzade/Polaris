const Database = require("better-sqlite3");

// Database faylını yaradır və ya mövcud olanı açır
const db = new Database("polaris.db");

// Xarici açarları aktivləşdiririk
db.pragma("foreign_keys = ON");

// Tədbirlər cədvəli
db.exec(`
    CREATE TABLE IF NOT EXISTS events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        date TEXT NOT NULL,
        capacity INTEGER NOT NULL CHECK(capacity > 0)
    );
`);

// İştirakçılar cədvəli
db.exec(`
    CREATE TABLE IF NOT EXISTS registrations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        event_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL COLLATE NOCASE,
        FOREIGN KEY (event_id) REFERENCES events(id),
        UNIQUE(event_id, email)
    );
`);

module.exports = db;
const sqlite3 = require('sqlite3').verbose();
const DBSOURCE = "bookings.db";

const db = new sqlite3.Database(DBSOURCE, (err) => {
    if (err) {
      // Critical error, cannot continue
      console.error("Error connecting to database:", err.message);
      throw err;
    } else {
        console.log('Connected to the SQLite database.');
        // This schema is designed to work perfectly with the server.js logic.
        // All optional fields (name, email, phone, etc.) are simple TEXT and allow NULLs by default.
        const sql = `CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT,
            phone TEXT,
            address TEXT,
            pest_type TEXT,
            pest_location TEXT,
            pest_count TEXT,
            property_size TEXT,
            quote REAL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            is_existing_customer BOOLEAN,
            contract_number TEXT,
            premise_number TEXT
        )`;

        db.run(sql, (err) => {
            if (err) {
                // Error during table creation
                console.error("Error creating bookings table:", err.message);
            } else {
                console.log("Bookings table is ready.");
            }
        });
    }
});

module.exports = db;
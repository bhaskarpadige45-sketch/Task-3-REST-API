
const Database = require("better-sqlite3");

const db = new Database("internships.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS internships (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    domain TEXT NOT NULL,
    mode TEXT NOT NULL,
    location TEXT,
    skills TEXT,
    openings INTEGER,
    duration_weeks INTEGER,
    applications_open INTEGER DEFAULT 1
  );
`);

module.exports = db;

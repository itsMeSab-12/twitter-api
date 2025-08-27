import fs from "fs";
import path from "path";
import Database from "better-sqlite3";
import type { Database as BetterSqlite3Database } from "better-sqlite3";

const dir = path.join(process.cwd(), "/src/db-server");
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true }); // creates src/db
}

const db: BetterSqlite3Database = new Database(path.join(dir, "app.db"));
db.pragma("journal_mode = WAL");
const schemaPath = path.join(process.cwd(), "/src/db/schema.sql")
const schema = fs.readFileSync(schemaPath, "utf8");
try {
    db.exec(schema);
    db.pragma("foreign_keys = ON");
} catch (err) {
    console.error(err);
}

export default db;
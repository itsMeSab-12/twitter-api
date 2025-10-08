# Good Practices for Secure and Robust SQLite Setup

---

## ✅ **1. Understand Your Goals for Day 2**

* Use **SQLite** (via `better-sqlite3`) as your storage layer.
* Ensure **data integrity**, **foreign key enforcement**, and **transaction safety**.
* Optimize for **fast reads/writes** and reduce risk of corruption.
* Prepare structure that can later evolve into Postgres (so keep layers clean).

---

### ✅ **2. Key Considerations for a Robust Setup**

1. **File Location & Access**

   * Store the `.db` file in a controlled directory (not project root if in production).
   * Make sure directory exists (`fs.mkdirSync` is okay for dev).

2. **Journal Mode**

   * Set `WAL` mode:

     ```sql
     PRAGMA journal_mode = WAL;
     ```

     WAL (Write-Ahead Logging) improves concurrency and crash safety.

3. **Foreign Keys**

   * Enable `PRAGMA foreign_keys = ON;` so constraints are enforced.

4. **Schema Management**

   * Load schema from a `schema.sql` file, not hardcoded.
   * Use `db.exec(schema)` at startup.
   * Keep schema migration-friendly (don’t just overwrite later).

5. **Transactions for Writes**

   * Always wrap **INSERT/UPDATE/DELETE** in transactions for atomicity.

6. **Prepared Statements**

   * Use `db.prepare(...)` for queries. This prevents **SQL injection** and improves performance.

7. **Indexes**

   * Add indexes for frequent `WHERE` conditions or joins.

8. **Error Handling**

   * Catch and log DB errors with meaningful context.
   * Fail fast if schema load fails.

---

### ✅ **3. Type Safety & TS Practices**

* **Do not export `better-sqlite3` directly**; wrap it in a custom DB utility.
* Use **return types** for queries, e.g.:

  ```ts
  function getUserById(id: number): User | undefined
  ```

* Define **types in `/types`**, e.g. `User`, `Tweet`.

---

### ✅ **4. I/O Optimization Tips**

* **Batch Inserts**: If you need to insert multiple rows, use a single transaction.
* **Indexes**: Add indexes for queries you use often (but don’t overdo it early).
* **Use WAL**: Already mentioned—boosts performance.

---

### ✅ **5. Security Basics**

* Validate **all input** before inserting (don’t trust controllers).
* Use **prepared statements** (prevents SQL injection).
* Ensure **schema constraints** (e.g., `NOT NULL`, `UNIQUE`, `CHECK`).

---

### ✅ **6. Structure Suggestion**

For now:

```txt
src/
  db/
    client.ts        // DB connection + initialization
    schema.sql       // CREATE TABLE statements
  services/
    userService.ts   // Actual DB queries
```

Later, you can move to a **repository pattern** to abstract DB operations.

---

### ✅ **7. Immediate Action Items**

1. **Ensure PRAGMA settings** are applied in `client.ts`.
2. **Write schema in `schema.sql`** (users, tweets tables).
3. Implement **a simple service function**, e.g.:

   * `createUser(username: string, password: string)`
   * `getUserById(id: number)`
4. Use **prepared statements** for those queries.

---

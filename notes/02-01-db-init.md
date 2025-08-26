
# ✅ **Step-by-step for Day 2 with better-sqlite3**

1. Install: `npm install better-sqlite3`
2. Setup `db/client.ts` with a single DB connection
3. Create `users` and `tweets` tables with proper schema and indexes
4. Create `userQueries.ts` and `tweetQueries.ts` with **parameterized queries**
5. Implement `insertUser`, `findUserByEmail`, `insertTweet`, `getTweets`
6. Wrap calls in **transactions** if needed
7. Ensure **passwords hashed** before insert
8. Keep all DB access **through these functions**, never in controllers

---

---

## **1️⃣ Choose the Right Library**

* `better-sqlite3` is excellent because it’s:

  * Synchronous (simpler for beginners)
  * High-performance for **read-heavy** workloads
  * ACID-compliant
* Avoid async wrappers for now — sync queries are predictable and easier to debug.

---

## **2️⃣ Database Initialization**

* Create a **single DB connection per app**.
* Example:

```ts
// src/db/client.ts
import Database from 'better-sqlite3';
import path from 'path';

const db = new Database(path.resolve(':memory:'), { verbose: console.log }); 
// For persistence: replace ':memory:' with a file path

export default db;
```

* Keep **all DB calls through this single connection**.
* Don’t open/close DB per request → expensive I/O.

---

## **3️⃣ Table Schema Design**

Even in-memory, design tables **as if for production**:

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tweets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  author_id INTEGER NOT NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(author_id) REFERENCES users(id) ON DELETE CASCADE
);
```

**Best practices:**

* Use **AUTOINCREMENT PKs** → stable IDs
* Use **TEXT with ISO timestamps** → consistent serialization
* Use **FOREIGN KEYS with ON DELETE CASCADE** → ensures referential integrity
* Index frequently queried columns (email, author\_id)

---

## **4️⃣ Security Considerations**

Even for in-memory SQLite:

1. **SQL Injection Prevention**

   * Always use **parameterized queries**:

    ```ts
    const stmt = db.prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)');
    stmt.run(email, hashedPassword);
    ```

    * Never concatenate user input into SQL strings.

2. **Password Storage**

   * Always hash passwords using **bcrypt or Argon2**.
   * Never store plaintext passwords.

3. **Data Validation**

   * Validate inputs **before DB layer** (Zod or manual checks).

---

## **5️⃣ I/O Optimization**

1. **Batch writes** if needed:

   * Use transactions to reduce commit overhead:

    ```ts
    const insertMany = db.transaction((tweets) => {
    for (const t of tweets) {
        db.prepare('INSERT INTO tweets (author_id, body) VALUES (?, ?)').run(t.authorId, t.body);
    }
    });
    ```

2. **Prepared statements for repeated queries**:

    ```ts
    const insertTweetStmt = db.prepare('INSERT INTO tweets (author_id, body) VALUES (?, ?)');
    insertTweetStmt.run(authorId, body);
    ```

    * This avoids repeated SQL parsing overhead.

3. **Indexes for fast lookups**

    ```sql
    CREATE INDEX idx_tweets_author ON tweets(author_id);
    CREATE UNIQUE INDEX idx_users_email ON users(email);
    ```

---

## **6️⃣ Robustness Practices**

1. **Wrap DB calls with try/catch**

   * Prevent app crash on unique constraint violations or unexpected errors
2. **Abstract DB layer**

   * Use `tweetQueries.ts` and `userQueries.ts` → don’t scatter SQL across controllers
3. **Transactions for related operations**

   * Example: create user + initial tweet atomically

---

## **7️⃣ Persistence & Swap**

* Even though in-memory is fine for dev:

  * You can later persist to a file (`new Database('./dev.db')`)
  * The DB abstraction layer you build now can **swap to Postgres** later with minimal code changes
* Keep types consistent: `TweetRow`, `TweetResponse` → decouples DB layer from service layer

---

## **8️⃣ Recommended Folder Structure for DB Layer**

```txt
/db
  client.ts          # single db connection
  userQueries.ts     # all user-related SQL
  tweetQueries.ts    # all tweet-related SQL
```

* Each file exports **functions only**, never raw DB access from controllers.

---

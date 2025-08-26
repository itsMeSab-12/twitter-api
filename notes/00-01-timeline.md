# TIMELINE

---

## ✅ **Day 1 — Project Setup & Health Check**

### **Goals**

* Set up the TypeScript backend project
* Run a basic Express server
* Add environment config

### **Learn**

* `npm init`, TypeScript basics (`tsc`), `ts-node-dev` or `nodemon`
* Why `.env` and `dotenv` matter for secrets/config

### **Tasks**

1. Initialize project:

   ```bash
   mkdir twitter-api && cd twitter-api
   npm init -y
   npm install express dotenv
   npm install -D typescript ts-node-dev @types/express @types/node
   npx tsc --init
   ```

2. Create folder structure:

   ```txt
   /src
     ├── app.ts        // Express app config
     ├── routes/       // For future routes
     └── server.ts     // App entry point
   ```

3. Implement `/health` route:

   ```ts
   app.get('/health', (req, res) => res.json({ status: 'ok' }));
   ```

4. Add `dotenv` and read `PORT` from `.env`

✅ **Deliverable**: Running server on `localhost:3000/health` returns `{ status: "ok" }`.

---

## ✅ **Day 2 — Database Setup & Users Table**

### **Goals**

* Set up Postgres (use Docker if possible)
* Create `users` table
* Understand why we normalize data

### **Learn**

* SQL basics: `CREATE TABLE`, `INSERT`, `SELECT`
* Why relational DB is good for this case

### **Tasks**

1. Install Postgres locally or run Docker:

   ```bash
   docker run --name twitter-db -e POSTGRES_PASSWORD=secret -p 5432:5432 -d postgres
   ```

2. Add `pg` or `Prisma` (Prisma if you want schema + migrations):

   ```bash
   npm install pg
   ```

3. Create `users` table:

   ```sql
   CREATE TABLE users (
     id SERIAL PRIMARY KEY,
     email TEXT UNIQUE NOT NULL,
     password_hash TEXT NOT NULL,
     name TEXT NOT NULL,
     created_at TIMESTAMP DEFAULT NOW()
   );
   ```

4. Connect DB in code and test a query.

✅ **Deliverable**: You can insert and fetch a user manually from DB via code.

---

## ✅ **Day 3 — Register User API**

### **Goals**

* Implement `POST /auth/register`
* Securely store passwords

### **Learn**

* Why password hashing matters
* Difference between bcrypt and Argon2 (pick bcrypt for now)

### **Tasks**

1. Install `bcrypt`:

   ```bash
   npm install bcrypt
   npm install -D @types/bcrypt
   ```

2. Create `register` handler:

   * Validate input (email, password, name)
   * Hash password
   * Insert into `users`
   * Return user data (excluding password)

✅ **Deliverable**: You can register a new user via API.

---

## ✅ **Day 4 — Login & JWT Auth**

### **Goals**

* Implement `POST /auth/login`
* Issue JWT for authenticated users

### **Learn**

* What JWT is, why short-lived tokens
* Role of secret keys and `exp`

### **Tasks**

1. Install JWT:

   ```bash
   npm install jsonwebtoken
   npm install -D @types/jsonwebtoken
   ```

2. Implement login:

   * Verify email/password
   * Generate JWT (`sub` = user.id)
3. Create `authMiddleware`:

   * Check `Authorization: Bearer <token>`
   * Attach user to `req.user`

✅ **Deliverable**: Protected route (`GET /me`) returns current user only with a valid token.

---

## ✅ **Day 5 — Tweets: Create & List**

### **Goals**

* Implement `POST /tweets`
* Implement `GET /tweets` (all tweets, no pagination yet)

### **Learn**

* Why foreign keys matter
* Simple JOIN between tweets and users

### **Tasks**

1. Create `tweets` table:

   ```sql
   CREATE TABLE tweets (
     id SERIAL PRIMARY KEY,
     author_id INTEGER REFERENCES users(id),
     body TEXT NOT NULL,
     created_at TIMESTAMP DEFAULT NOW()
   );
   ```

2. Implement:

   * `POST /tweets` (auth required)
   * `GET /tweets` (return tweets + author name)

✅ **Deliverable**: Authenticated user can post tweets and fetch all tweets.

---

## ✅ **Day 6 — Refactor & Add Structure**

### **Goals**

* Organize code into layers
* Separate concerns (routes, controllers, DB)

### **Learn**

* Why modularization matters
* Folder patterns for clean APIs

### **Tasks**

Refactor into:

```txt
/src
  /routes
    auth.ts
    tweets.ts
  /controllers
    authController.ts
    tweetController.ts
  /db
    index.ts
  app.ts
  server.ts
```

✅ **Deliverable**: Codebase looks clean and easy to maintain.

---

## ✅ **Day 7 — Review & Identify Pain Points**

### **Goals**

* Test API end-to-end with Postman or curl
* Document what feels hard/unsafe

### **Checklist**

* Is login persistent? (You’ll notice JWT can’t be refreshed)
* Does tweets list grow too big? (Pagination need)
* What happens if same tweet posted twice? (Idempotency idea)
* Any unhandled errors? (Need error middleware)
* Security gaps? (Rate limiting, input validation)

Write these down. **This drives next phase.**

---

### 🔑 **Mindset Reminder**

This first week = **minimum working system**. After that, **iterate when you hit pain**:

* Pain: “I can’t paginate” → Learn cursor pagination.
* Pain: “People spam tweets” → Learn rate limiting.
* Pain: “JWT expired” → Learn refresh tokens & sessions.
* Pain: “Deploying manually sucks” → Learn CI/CD & AWS.

---

👉 Do you want me to also give you:
**✔ A starter folder structure + code skeleton for Day 1** (with Express & TS ready)
**✔ A visual roadmap of what to add after Week 1 (security, scaling, etc.)**

Which one should I prepare first?

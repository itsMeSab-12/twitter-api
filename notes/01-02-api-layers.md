# ✅ **How the Layers Work**

---

| Layer          | Responsibility                                                            |
| -------------- | ------------------------------------------------------------------------- |
| **Route**      | Maps URL to controller; adds middlewares (auth, validation)               |
| **Controller** | Handles HTTP request/response; extracts data; calls service; returns JSON |
| **Service**    | Business logic; validations; orchestration; calls DB layer                |
| **DB Layer**   | SQL queries / ORM; transforms DB rows into TypeScript-friendly objects    |
| **Types**      | Domain models & input DTOs; ensures type safety across layers             |

---

**Benefits:**

* Controllers stay **thin** → easy to test services independently
* Services are **pure logic** → reusable, testable without HTTP
* DB queries are **isolated** → easy to swap DB or mock in tests
* Type safety is enforced end-to-end

---

## CREATE TWEET EXAMPLE

---

## **Folder Structure for This Example**

```
src/
  routes/
    tweetRoutes.ts
  controllers/
    tweetController.ts
  services/
    tweetService.ts
  db/
    client.ts
    tweetQueries.ts
  types/
    tweet.ts
```

---

## **1️⃣ types/tweet.ts**

```ts
export interface Tweet {
  id: number;
  authorId: number;
  body: string;
  createdAt: string;
}

export interface CreateTweetInput {
  authorId: number;
  body: string;
}
```

---

## **2️⃣ db/client.ts**

```ts
import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

export const db = new Pool({
  connectionString: process.env.DATABASE_URL,
});
```

---

## **3️⃣ db/tweetQueries.ts**

```ts
import { db } from "./client";
import { CreateTweetInput, Tweet } from "../types/tweet";

export async function insertTweet(input: CreateTweetInput): Promise<Tweet> {
  const result = await db.query(
    `INSERT INTO tweets (author_id, body) 
     VALUES ($1, $2) 
     RETURNING id, author_id, body, created_at`,
    [input.authorId, input.body]
  );
  const row = result.rows[0];
  return {
    id: row.id,
    authorId: row.author_id,
    body: row.body,
    createdAt: row.created_at.toISOString(),
  };
}
```

---

## **4️⃣ services/tweetService.ts**

```ts
import { CreateTweetInput, Tweet } from "../types/tweet";
import * as tweetQueries from "../db/tweetQueries";

export async function createTweet(input: CreateTweetInput): Promise<Tweet> {
  // Here you can add business logic, validations, hooks
  if (input.body.length > 280) {
    throw new Error("Tweet body cannot exceed 280 characters");
  }

  // Call the DB layer
  const tweet = await tweetQueries.insertTweet(input);
  return tweet;
}
```

---

## **5️⃣ controllers/tweetController.ts**

```ts
import { Request, Response } from "express";
import * as tweetService from "../services/tweetService";
import { CreateTweetInput } from "../types/tweet";

export async function createTweetController(req: Request, res: Response) {
  try {
    const input: CreateTweetInput = {
      authorId: req.user.id, // assume auth middleware attached user
      body: req.body.body,
    };

    const tweet = await tweetService.createTweet(input);
    res.status(201).json(tweet);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}
```

---

## **6️⃣ routes/tweetRoutes.ts**

```ts
import { Router } from "express";
import { createTweetController } from "../controllers/tweetController";
import { authMiddleware } from "../lib/authMiddleware";

const router = Router();

router.post("/", authMiddleware, createTweetController);

export default router;
```

---

## **7️⃣ app.ts**

```ts
import express from "express";
import tweetRoutes from "./routes/tweetRoutes";

const app = express();

app.use(express.json());
app.use("/tweets", tweetRoutes);

export default app;
```

---

## **8️⃣ server.ts**

```ts
import app from "./app";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```
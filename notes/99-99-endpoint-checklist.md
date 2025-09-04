# Feature Tracker

## **Twitter-like API development checklist**

---

## ✅ Core API Checklist (by feature area)

### 🛂 Authentication

* [x] `POST /auth/register` – Create new user accounts
* [x] `POST /auth/login` – Log in and issue token
* [ ] Reset Password
* [x] Password hashing (bcrypt or similar)
* [x] Token-based auth middleware (JWT verification)
* [ ] Token expiration and refresh strategy (optional for prototype)

---

### 👤 User Profiles

* [x] `GET /users/me` – Fetch current authenticated user profile
* [x] `GET /users/{userId}` – Fetch another user’s profile
* [ ] `PATCH /users/me` – Update profile (bio, name, etc.)
* [ ] Update Password, email id
* [x] Profile validation (length, special chars, etc.)
* [x] Proper error handling (404 if user not found)

---

### ➕ Following / Followers

* [ ] `POST /users/{userId}/follow` – Follow a user
* [ ] `DELETE /users/{userId}/follow` – Unfollow a user
* [ ] `GET /users/me/followers` (optional)
* [ ] `GET /users/me/following` (optional)
* [ ] Ensure cannot follow self
* [ ] Duplicate follow prevention

---

### 🐦 Tweets

* [x] `POST /tweets` – Create a tweet
* [x] `GET /tweets` – Fetch all tweets (todo: pagination)
* [x] `GET /tweets/{tweetId}` – Fetch single tweet with author info
* [x] `GET /users/me/tweets` – Fetch current authenticated user's tweets
* [x] `GET /users/{userId}/tweets` – Fetch user's tweets
* [x] `PATCH /tweets/{tweetId}` – Update tweet content (only if author)
* [x] `DELETE /tweets/{tweetId}` – Delete tweet (only if author)
* [x] Validation (max length, empty content prevention)
* [ ] Timestamps (createdAt / todo :updatedAt)

---

### ❤️ Likes

* [ ] `POST /tweets/{tweetId}/like` – Like a tweet
* [ ] `DELETE /tweets/{tweetId}/like` – Unlike a tweet
* [ ] Count likes per tweet
* [ ] Prevent multiple likes from same user

---

### 💬 Comments

* [ ] `POST /tweets/{tweetId}/comment` – comment a tweet
* [ ] `DELETE /tweets/{tweetId}/comment/{commentId}` – delete a comment
* [ ] `PATCH /tweets/{tweetId}/comment/{commentId}` – update a comment
* [ ] `POST /tweets/{tweetId}/reply/{commentId}` – reply to a comment of a tweet
* [ ] Count total comments (main + replies)

---

### 🔗 Retweets (optional for later)

* [ ] `POST /tweets/{tweetId}/retweet`
* [ ] `DELETE /tweets/{tweetId}/retweet`

---

### ⚙️ Infrastructure / Common

* [ ] Centralized error handler (consistent JSON error shape)
* [ ] Logging (request & error logs)
* [ ] Middleware:

  * [ ] Auth middleware
  * [ ] Input validation middleware (e.g. Zod, Joi)
* [ ] Rate limiting (optional)
* [ ] CORS setup (if frontend integration needed)

---

### 📦 Database / DAO Layer

* [x] User DAO (CRUD)
* [x] Auth DAO (CRUD)
* [x] Tweet DAO (CRUD)
* [ ] Follow DAO (follow/unfollow relationships)
* [ ] Like DAO
* [ ] Comment DAO
* [ ] Data model relationships (user ↔ tweets, tweets ↔ likes)

---

### 🚦 Testing

* [ ] Unit tests for DAOs
* [ ] Service layer tests (business logic)
* [ ] Integration tests for endpoints
* [ ] Auth-protected route tests
* [ ] Edge case tests (invalid input, unauthorized, not found)

---

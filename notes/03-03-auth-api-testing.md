# API TESTING STEPS

---

## **1. Register Endpoint (`POST /auth/register`)**

**Success Cases:**

* Valid input → user is created, returns 201.
* Optional fields omitted → defaults applied (e.g., `isAdmin = false`, `failedLoginCount = 0`).

**Validation Cases:**

* Invalid email format → 400.
* Weak password (fails regex) → 400.
* Names too short, empty, or contain invalid characters → 400.
* Invalid date of birth → under 13 or future date → 400.

**Error Cases:**

* Email already exists → 409 (DuplicateError).
* Database failure (simulate by corrupting DB / closing connection) → 500.

**Other Behaviours:**

* Ensure password is hashed in DB, not stored in plain text.
* `UserDAO` and `AuthDAO` created records correctly.
* Optional fields like `accLock` and `lastLockTime` default as expected.

---

## **2. Login Endpoint (`POST /auth/login`)**

**Success Cases:**

* Valid email + password → 200, JWT returned.
* Token payload contains correct `iss` (user id / public id).

**Failure Cases:**

* Wrong password → 401 (InvalidCredentialsError).
* Non-existent email → 401.
* Empty or invalid email/password fields → 400.
* Account lock simulation (if implemented) → 403 or custom response.

**Security Checks:**

* Verify JWT is signed with your secret.
* Verify JWT expiration works (`expiresIn`).
* Ensure password comparison uses hash (cannot match plaintext).

---

## **3. Logout Endpoint (`POST /auth/logout`)**

* Usually just invalidates token client-side (stateless).
* Test if endpoint responds correctly even with/without token.
* If you implement token blacklisting → verify blacklisted token cannot access protected routes.

---

## **4. JWT & Auth Flow**

* Access a **protected route** with valid token → allowed.
* Access with **expired token** → rejected.
* Access with **malformed token** → rejected.
* Access with **token signed with wrong secret** → rejected.

---

## **5. Edge Cases & Miscellaneous**

* SQL injection attempts → should be safely escaped by prepared statements.
* Very large input fields → check DB handles limits.
* Concurrent registration/login → check database consistency (unique email constraint).

---

**Testing Approach:**

* **Unit tests**: DAO, service logic (hashing, validation, duplicate checks).
* **Integration tests**: Full route tests using `supertest` or `axios`.
* **Security tests**: JWT integrity, password storage, input sanitization.

---

## Example Tweet api testing

You should test DAO methods for:

✅ Fetching an existing tweet

❌ Fetching a non-existing tweet (should throw NotFoundError)

✅ Fetching all tweets

✅ Fetching tweets by user

✅ Fetching a specific tweet by user

❌ Fetching a tweet with invalid user/tweet combo

✅ Updating a tweet’s content

❌ Updating a tweet that doesn’t exist

✅ Deleting a tweet

❌ Deleting a tweet that doesn’t exist

✅ Deleting all tweets by a user (even if none exist — should decide on throwing or returning true)
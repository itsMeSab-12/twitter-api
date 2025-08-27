# Auth API Implementation

---

## **1. First Step**

* **UserDAO**

  * `create()`, `find()` → can create users and look them up by internal ID.

* **AuthDAO**

  * `create()`, `findByEmail()`, `update()`, `delete()` → can store hashed passwords, check existence, update failed login counts.

* **Data validation layer** (DTOs)

* **Error handling** in DAO (custom errors like `NotFoundError`, `DuplicateError`)

These give you **the storage layer for authentication**.

---

## **2. Next Step**

### **Service Layer (Business Logic)**

* Maps client requests to DAO operations.
* Handles:

  1. **Password hashing & verification**

     * Hash on register (`bcrypt` / `argon2`)
     * Compare hash on login
  2. **JWT generation & verification** for stateless sessions

     * Embed `public_id` (or internal `user_id`) in token
     * Sign with secret key
  3. **Failed login counting / account locking** (optional)
  4. **Logout handling**

     * If stateless JWT → usually just delete token on client
     * If stateful session → invalidate in DB or in-memory store

### **Controller / API Layer**

* Expose routes like:

  * `POST /auth/register` → calls service to create user & auth record
  * `POST /auth/login` → validate credentials → return JWT
  * `POST /auth/logout` → optionally invalidate JWT/session

* Input validation with **Zod** or similar

* Proper HTTP status codes and error messages

---

## **3. Recommended Flow for `register` Endpoint**

```text
Client → POST /auth/register { firstName, lastName, email, password, ... }

1. Validate input (Zod)
2. Hash password
3. UserDAO.create(userData) → get user.id
4. AuthDAO.create({ userId: user.id, email, hashedPassword }) 
5. Return success / JWT
```

---

## **4. Recommended Flow for `login` Endpoint**

```text
Client → POST /auth/login { email, password }

1. Validate input
2. AuthDAO.findByEmail(email)
3. Compare password with stored hashedPassword
4. If match → generate JWT with userId/public_id
5. Return token
6. Optionally increment failedLoginCount on failure
```

---

### ✅ **Summary**

* **DAOs cover the storage layer** for users and auth credentials.
* You now need to implement:

  * Service layer: business logic (hashing, JWT, login rules)
  * Controller layer: HTTP endpoints + input validation
* After that, your basic `register/login/logout` endpoints can be implemented.

---


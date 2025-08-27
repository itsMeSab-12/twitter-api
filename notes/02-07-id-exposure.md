# **ID Exposure in Backend APIs — Summary**

## **1. Internal DB IDs**

* Usually **auto-increment integers**.
* Used internally for:

  * Joins
  * Foreign key relationships
  * CRUD operations
* **Risk** if exposed:

  * Sequential IDs are predictable → user enumeration (security vulnerability)
  * Reveals internal DB structure
  * Could be used in malicious IDOR attacks

---

## **2. Public-Facing Identifiers**

* **Purpose:** expose a safe, immutable reference to clients.
* Common choices:

  * **UUID/ULID** → globally unique, opaque
  * **Slugs / Handles** → human-readable unique identifier
* Advantages:

  * Cannot be easily guessed
  * Immutable (safe if user changes other attributes like email)
  * Can be safely used in URLs or API responses

---

## **3. Typical Industry Practice**

* Keep both **internal ID** and **public ID**:

  * `id` → internal numeric key for DB operations
  * `public_id` → external-facing identifier for APIs
* API workflow:

  1. Client uses `public_id` to query / update resources.
  2. Service layer translates `public_id` → `id` internally.
  3. DAO performs DB operations using `id`.
  4. Responses return `public_id`, never raw `id`.

---

## **4. JWT Usage**

* **JWT payload (`sub`)** often stores user identifier.
* Options:

  1. **Internal DB ID** → okay if internal-only, but sequential IDs are predictable.
  2. **Public ID (UUID)** → safer for client-facing APIs.
* Always validate JWT signature; token contents are **Base64-encoded, not secret**.

---

## **5. Security Countermeasures**

1. Do **not expose raw DB IDs** in API responses.
2. Use **immutable public IDs** for external references.
3. Validate all client input — never trust public IDs alone.
4. Only allow sensitive operations (update, delete) if authenticated and authorized.
5. Consider using **UUID/ULID** for future-proof scalability and distributed systems.

---

## **6. Implementation Steps**

1. **Add `public_id` column** in `users` table (UUID/ULID).
2. **Generate `public_id`** on user creation (DAO or service layer).
3. **Modify DAO**:

   * CRUD by `public_id` for API-facing operations.
   * CRUD by `id` internally for joins and DB operations.
4. **Service Layer**:

   * Translates public → internal IDs for DAO calls.
   * Returns public\_id in responses.
5. **JWT**:

   * Optionally store `public_id` instead of `id`.
6. **Client**:

   * Never sees or uses internal DB `id`.

---

✅ **TL;DR:**

* **Internal `id`** → for DB and internal logic.
* **Public `public_id`** → exposed to client, used in APIs and JWTs.
* This prevents enumeration, protects PII, and aligns with industry practices for production-grade apps.

---

If you want, I can also **draw a diagram showing full flow** from client → controller → service → DAO → DB using `public_id` and `internal id` so it’s visually easy to remember.

Do you want me to do that?

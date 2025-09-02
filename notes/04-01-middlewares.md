# MIDDLEWARES

---

## **1. What are Middlewares?**

In **Express.js**, a middleware is a **function that executes during the lifecycle of a request** before it reaches the final route handler. It can:

* Access the `req` and `res` objects.
* Modify the request/response.
* End the response early (e.g., send 401 Unauthorized).
* Pass control to the next middleware with `next()`.

**Signature:**

```ts
(req: Request, res: Response, next: NextFunction) => void
```

---

## **2. Common Use Cases for Middlewares**

1. **Authentication & Authorization**

   * Verify JWT tokens.
   * Check user roles (admin, moderator, regular user).

2. **Logging & Monitoring**

   * Log requests, response times, and errors.

3. **Input Validation**

   * Validate query params, body, headers before hitting the controller.

4. **Rate Limiting / Throttling**

   * Limit API calls to prevent abuse.

5. **Error Handling**

   * Capture errors in a centralized manner.

6. **Parsing Requests**

   * `express.json()`, `express.urlencoded()`.

---

## **3. Implementing Protected Routes Using Middleware**

**Step 1:** Create an auth middleware

```ts
import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../lib/utils"; // your JWT utility
import { UnauthorizedError } from "../lib/customErrors";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new UnauthorizedError("Missing token");
        }

        const token = authHeader.split(" ")[1];
        const payload = verifyToken(token); // returns decoded JWT payload
        // attach user info to request for controllers/services
        (req as any).user = payload;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Unauthorized" });
    }
};
```

---

**Step 2:** Apply middleware to routes

```ts
import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import { getProfileController } from "../controllers/userController";

const router = express.Router();

// Protected route
router.get("/profile", authMiddleware, getProfileController);

export default router;
```

* Any request to `/profile` will first go through `authMiddleware`.
* If JWT is valid → `next()` is called → `getProfileController` executes.
* If JWT invalid → response sent with 401 → controller never executes.

---

## **4. Patterns & Tips for Custom Middlewares**

1. **Parameterizable Middleware**

   * Example: role-based access control (RBAC)

   ```ts
   const authorize = (roles: string[]) => (req, res, next) => {
       const userRole = (req as any).user.role;
       if (!roles.includes(userRole)) return res.status(403).json({ message: "Forbidden" });
       next();
   };

   router.get("/admin", authMiddleware, authorize(["admin"]), adminController);
   ```

2. **Error-Handling Middleware**

   * Catches all errors in one place.

   ```ts
   app.use((err, req, res, next) => {
       console.error(err);
       res.status(500).json({ message: "Internal Server Error" });
   });
   ```

3. **Chaining Middlewares**

   * Apply multiple middlewares sequentially.

   ```ts
   router.post("/update", authMiddleware, validateBody(UpdateSchema), updateController);
   ```

4. **Global vs Route-Level**

   * Global: affects all routes (`app.use(cors())`, `app.use(logger)`).
   * Route-level: applied to specific routes for fine-grained control.

---

## **5. Summary**

* Middlewares are **request interceptors** that can inspect/modify requests and responses.
* Use them for **authentication, validation, logging, rate-limiting**, and more.
* **Protected routes** are implemented by checking auth (e.g., JWT) in middleware before controller execution.
* Patterns: parameterizable (roles, rate limits), chaining, global vs route-level, centralized error handling.

---


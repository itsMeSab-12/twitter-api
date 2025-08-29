# Zod

Zod is a **TypeScript-first schema validation library** that lets you define and enforce data structures at runtime while keeping type safety. It’s very popular in modern TypeScript/Node.js apps because it combines **runtime validation** (like `Joi`) with **compile-time type inference**.

---

## ✅ **Why Zod?**

* **Type safety:** You define one schema and get both validation and TypeScript types.
* **Runtime validation:** Ensures incoming data (e.g., from API requests) matches the schema.
* **Built-in parsing:** Automatically converts validated data to typed objects.
* **No separate type + validation definition:** Unlike `Joi` + TS, Zod does both in one go.

---

## ✅ **Basic Workflow**

1. **Define a schema**
2. **Validate input using `.parse()` or `.safeParse()`**
3. **Use inferred TypeScript type**

---

### ✅ Example: Simple Validation

```ts
import { z } from 'zod';

// 1. Define schema
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

// 2. Validate input
const input = {
  email: "user@example.com",
  password: "mypassword"
};

try {
  const validated = loginSchema.parse(input); // throws if invalid
  console.log(validated); // safe, strongly typed
} catch (err) {
  console.error(err.errors); // ZodError with details
}
```

---

### ✅ `safeParse()` vs `parse()`

* `parse()` → **throws error** if validation fails
* `safeParse()` → **returns `{ success, data/error }`** (better for controllers)

```ts
const result = loginSchema.safeParse(input);
if (!result.success) {
  console.log(result.error.errors);
} else {
  console.log(result.data); // typed and valid
}
```

---

### ✅ Type Inference (No Duplicate Types!)

```ts
type LoginInput = z.infer<typeof loginSchema>;

const myData: LoginInput = {
  email: "abc@example.com",
  password: "mypassword"
};
```

**Benefit:** No need to define `interface LoginInput` separately.

---

## ✅ Common Features You’ll Use

### 1. **Primitive Types**

```ts
z.string().min(3).max(50);
z.number().int().positive();
z.boolean();
z.date();
```

### 2. **Optional & Default**

```ts
z.string().optional();
z.boolean().default(false);
```

### 3. **Nested Objects**

```ts
const userSchema = z.object({
  id: z.number(),
  profile: z.object({
    name: z.string(),
    age: z.number().optional()
  })
});
```

### 4. **Arrays**

```ts
z.array(z.string()); // string[]
```

### 5. **Enums**

```ts
z.enum(['ADMIN', 'USER']);
```

---

## ✅ Example for Your Auth Controller (Login)

```ts
const loginSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(8, "Password must be at least 8 chars long")
});

const result = loginSchema.safeParse(req.body);
if (!result.success) {
  return res.status(400).json({ errors: result.error.errors });
}
const validatedData = result.data; // { email: string; password: string }
```

---
Here are **recommended validation rules** for each field, based on security best practices and user experience:

---

### ✅ **Email**

* Must be a valid email format.
* Should not allow whitespace.
* (Optional) Max length: 254 characters (RFC standard).

**Zod Example:**

```ts
email: z.string()
  .email("Invalid email format")
  .max(254, "Email too long")
```

---

### ✅ **Password**

**Goals:** Strong, secure, user-friendly.

**Rules:**

* Minimum **8 characters** (absolute minimum for security).
* Include **at least 1 uppercase**, **1 lowercase**, **1 number**, and **1 special character** (optional but recommended for strength).
* Max length: \~64 characters (practical upper bound).

**Regex for strong password:**
`/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,64}$/`

**Zod Example:**

```ts
password: z.string()
  .min(8, "Password must be at least 8 characters")
  .max(64, "Password too long")
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/,
    "Password must include uppercase, lowercase, number, and special character"
  )
```

---

### ✅ **Name (First/Last)**

**Rules:**

* Only letters (allow accents and spaces).
* No numbers or special characters.
* Length: 2–50 characters.

**Regex:** `/^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/`

**Zod Example:**

```ts
name: z.string()
  .min(2, "Name too short")
  .max(50, "Name too long")
  .regex(/^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/, "Name can only contain letters and spaces")
```

---

### ✅ **Date of Birth (DOB)**

**Rules:**

* Must be a valid date.
* Must not be in the future.
* Must be **at least 13 years old** (for most platforms).
* (Optional) Max age: 120 years.

**Zod Example with custom refinement:**

```ts
dob: z.string().refine((val) => {
  const date = new Date(val);
  const now = new Date();
  const age = (now.getFullYear() - date.getFullYear());
  return age >= 13 && age <= 120 && date <= now;
}, "Invalid date of birth")
```

Or using `z.date()`:

```ts
dob: z.date().refine((date) => {
  const now = new Date();
  const age = now.getFullYear() - date.getFullYear();
  return age >= 13 && age <= 120 && date <= now;
}, "Invalid date of birth");
```

---

✅ Do you want me to **write a complete Zod schema for `register` (email, password, name, DOB)**
**+ a login schema**, and show how to use `.safeParse()` in your controller?
Or should I **also add optional fields like `isAdmin` and defaults for booleans**?

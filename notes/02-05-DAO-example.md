# DAO (Data Access Object)

**Data Access Layer (DAL)** — often implemented using the **DAO (Data Access Object) pattern** — is a crucial architectural concept in backend development.

---

## ✅ 1. What is the Data Access Layer?

* **Definition**: The Data Access Layer is the part of your backend that interacts **directly with the database**.
* **Purpose**: To **isolate database logic** from business logic.
* **Benefit**: If you change your database (e.g., MySQL → PostgreSQL or add caching), your service layer and controllers remain unaffected.

---

## ✅ 2. What is DAO (Data Access Object)?

* DAO is an **object or class responsible for abstracting and encapsulating all access to the data source**.
* Instead of writing raw queries inside your route handlers or services, you delegate all database operations to DAO classes.

---

### **Structure**

Common structure in a Node.js/Express project:

```txt
src/
  controllers/
    userController.js
  services/
    userService.js
  dao/
    userDAO.js
  db/
    connection.js
```

* **Controller** → Handles HTTP requests/responses.
* **Service** → Business logic (validation, transformations).
* **DAO** → Data access (SQL queries, ORM methods).
* **DB Layer** → Manages DB connections and pooling.

---

## ✅ 3. Responsibilities of DAO Methods

Each DAO method typically handles **one type of database operation** for an entity.

Example: `UserDAO` methods:

```javascript
class UserDAO {
    // 1. Fetch user by ID
    async getUserById(id) {
        const query = 'SELECT * FROM users WHERE id = ?';
        const [rows] = await db.execute(query, [id]);
        return rows[0];
    }

    // 2. Create a new user
    async createUser(userData) {
        const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
        const [result] = await db.execute(query, [userData.name, userData.email, userData.password]);
        return result.insertId;
    }

    // 3. Update user details
    async updateUser(id, userData) {
        const query = 'UPDATE users SET name = ?, email = ? WHERE id = ?';
        await db.execute(query, [userData.name, userData.email, id]);
        return true;
    }

    // 4. Delete user
    async deleteUser(id) {
        const query = 'DELETE FROM users WHERE id = ?';
        await db.execute(query, [id]);
        return true;
    }

    // 5. Fetch all users
    async getAllUsers() {
        const query = 'SELECT * FROM users';
        const [rows] = await db.execute(query);
        return rows;
    }
}

module.exports = new UserDAO();
```

---

## ✅ 4. Why use DAO?

* **Separation of concerns**: Your service layer focuses on logic, DAO focuses on data.
* **Reusability**: DAO can be used in multiple services.
* **Maintainability**: If you switch from MySQL to MongoDB, only DAO changes.

---

## ✅ 5. Relationship with Service Layer

A **service** uses DAO like this:

```javascript
const UserDAO = require('../dao/userDAO');

class UserService {
    async registerUser(userData) {
        // Business logic (hash password, validate data)
        const userId = await UserDAO.createUser(userData);
        return { id: userId, ...userData };
    }

    async getUserProfile(id) {
        const user = await UserDAO.getUserById(id);
        if (!user) throw new Error('User not found');
        return user;
    }
}

module.exports = new UserService();
```

---

## ✅ 6. Best Practices

✔ **Keep DAO methods focused** → One DB operation per method.
✔ **Never mix business logic in DAO** → That belongs in Service Layer.
✔ **Use transactions in DAO layer** for multiple related DB operations.
✔ **Add error handling** in DAO or bubble it up for centralized error middleware.
✔ **Use parameterized queries** to prevent SQL injection.

---

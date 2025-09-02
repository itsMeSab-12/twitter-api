# 📄 Twitter-like API Specification (Draft v1)

## 1. Overview

This is a RESTful JSON API for a microblogging platform. It allows:

* User authentication and profile management
* Creating and reading tweets
* Following and unfollowing users
* Liking and unliking tweets

All requests and responses are JSON unless otherwise noted. Authentication uses Bearer tokens (JWT or similar) sent in the `Authorization` header.

---

## 2. Authentication

### `POST /auth/register`

Register a new user.

| Field    | Type   | Required | Notes              |
| -------- | ------ | -------- | ------------------ |
| email    | string | ✅        | Must be unique     |
| username | string | ✅        | 3-30 chars, unique |
| password | string | ✅        | Min length 8       |

**Request:**

```json
{
  "email": "alice@example.com",
  "username": "alice",
  "password": "SuperSecret123"
}
```

**Response (201):**

```json
{
  "id": 42,
  "email": "alice@example.com",
  "username": "alice",
  "createdAt": "2025-09-01T12:00:00Z"
}
```

---

### `POST /auth/login`

Log in and get a token.

| Field    | Type   | Required |
| -------- | ------ | -------- |
| email    | string | ✅        |
| password | string | ✅        |

**Response (200):**

```json
{
  "token": "<JWT>",
  "user": {
    "id": 42,
    "username": "alice"
  }
}
```

---

## 3. User Profiles

### `GET /users/me`

Return the authenticated user’s profile.

**Response (200):**

```json
{
  "id": 42,
  "username": "alice",
  "bio": "Frontend dev",
  "followersCount": 123,
  "followingCount": 456
}
```

---

### `GET /users/{userId}`

Return another user’s profile.

Path param:

| Name   | Type   | Required | Notes              |
| ------ | ------ | -------- | ------------------ |
| userId | number | ✅        | The target user id |

---

### `PATCH /users/me`

Update the authenticated user’s profile.

**Body (partial update):**

```json
{
  "bio": "Backend + Cloud now"
}
```

---

## 4. Following

### `POST /users/{userId}/follow`

Follow a user.

**Response (200):**

```json
{ "following": true }
```

---

### `DELETE /users/{userId}/follow`

Unfollow a user.

**Response (200):**

```json
{ "following": false }
```

---

## 5. Tweets

### `POST /tweets`

Create a new tweet.

| Field | Type   | Required | Notes         |
| ----- | ------ | -------- | ------------- |
| text  | string | ✅        | Max 280 chars |

**Response (201):**

```json
{
  "id": 9001,
  "authorId": 42,
  "text": "Hello world",
  "createdAt": "2025-09-01T12:34:56Z"
}
```

---

### `GET /tweets`

Return a public timeline.

Query params:

| Name   | Type   | Default | Notes          |
| ------ | ------ | ------- | -------------- |
| limit  | number | 20      | Max 100        |
| offset | number | 0       | For pagination |

---

### `GET /users/{userId}/tweets`

List tweets for a given user.

Same query params as `/tweets`.

---

### `GET /tweets/{tweetId}`

Return a single tweet.

Path param:

| Name    | Type   | Required |
| ------- | ------ | -------- |
| tweetId | number | ✅        |

---

### `DELETE /tweets/{tweetId}`

Delete the authenticated user’s tweet.

---

## 6. Likes

### `POST /tweets/{tweetId}/like`

Like a tweet.

---

### `DELETE /tweets/{tweetId}/like`

Unlike a tweet.

---

## 7. Common Conventions

* **Errors**: All errors follow the same shape:

```json
{
  "error": "NotFoundError",
  "message": "Tweet not found"
}
```

* **Versioning**: Prefix all endpoints with `/v1/` when production ready.

* **Pagination**: Always use `limit` and `offset` (or consider `cursor` for large scale).

---

This spec gives your team:

* A list of all endpoints (with paths, methods, parameters)
* Expected input and output structures
* Consistent conventions across resources
* A clear mental model for future extension (retweets, hashtags, search, etc.)

---

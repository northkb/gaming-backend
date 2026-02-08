# Gaming News & Reviews Platform — Backend API

REST API for a gaming news and reviews platform. Users can register, log in, manage their profile, and perform full CRUD on their game reviews. Includes integration with the RAWG API for game search.

## Tech Stack

- **Node.js** + **Express.js**
- **MongoDB** + **Mongoose**
- **JWT** (jsonwebtoken) for authentication
- **bcryptjs** for password hashing
- **Joi** for request validation
- **RAWG API** for external games data

## Setup and Installation

1. **Clone and install dependencies**

   ```bash
   cd gaming-backend
   npm install
   ```

2. **Environment variables**

   Copy `.env.example` to `.env` and set:

   - `PORT` — Server port (default `5000`)
   - `MONGODB_URI` — MongoDB connection string (e.g. `mongodb://localhost:27017/gaming-reviews`)
   - `JWT_SECRET` — Secret key for signing JWTs (use a long random string in production)
   - `RAWG_API_KEY` — Get a free key at [RAWG API](https://rawg.io/apidocs)

3. **Run the server**

   ```bash
   npm start
   ```

   For development with auto-restart:

   ```bash
   npm run dev
   ```

4. **MongoDB**

   Ensure MongoDB is running locally or use a cloud instance (e.g. MongoDB Atlas) and set `MONGODB_URI` in `.env`.

## API Documentation

Base URL: `http://localhost:5000` (or your deployed URL).

### Authentication (Public)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register: body `username`, `email`, `password`. Returns `token` and `user`. |
| POST | `/api/auth/login` | Public | Login: body `email`, `password`. Returns `token` and `user`. |

### User (Private — requires `Authorization: Bearer <token>`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/users/profile` | Private | Get logged-in user profile. |
| PUT | `/api/users/profile` | Private | Update profile: body may include `username`, `avatar`, `bio`. |

### Reviews (Private — requires `Authorization: Bearer <token>`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/reviews` | Private | Create review: body `title`, `content`, `gameName`, `rating` (1–10). |
| GET | `/api/reviews` | Private | Get all reviews of the logged-in user. |
| GET | `/api/reviews/:id` | Private | Get one review (only if owner). |
| PUT | `/api/reviews/:id` | Private | Update review (only if owner). |
| DELETE | `/api/reviews/:id` | Private | Delete review (only if owner). |

### Games — External API (Public)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/games?search=...&page=1&page_size=10` | Public | Search games via RAWG API. Query: `search`, `page`, `page_size`. |

## Example Requests

**Register**

```http
POST /api/auth/register
Content-Type: application/json

{ "username": "gamer1", "email": "gamer@example.com", "password": "secret123" }
```

**Login**

```http
POST /api/auth/login
Content-Type: application/json

{ "email": "gamer@example.com", "password": "secret123" }
```

**Get profile (private)**

```http
GET /api/users/profile
Authorization: Bearer <your-jwt-token>
```

**Create review (private)**

```http
POST /api/reviews
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{ "title": "Great game", "content": "Loved it.", "gameName": "The Witcher 3", "rating": 9 }
```

**Search games (public)**

```http
GET /api/games?search=zelda&page=1&page_size=5
```

## Deployment

Deploy to Render, Railway, or Replit. Set all variables from `.env.example` in the platform’s environment (no `.env` file in production). Ensure `MONGODB_URI` points to a reachable database and `JWT_SECRET` is strong and secret.

## Project Structure

- `src/config` — DB connection
- `src/models` — Mongoose User and Review
- `src/controllers` — Auth, users, reviews, games (external API)
- `src/routes` — Route definitions and middleware wiring
- `src/middleware` — Auth (JWT), validation (Joi), global error handler
- `src/app.js` — Express app and route mounting
- `server.js` — Entry point, DB connect, listen

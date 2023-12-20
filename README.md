# dishbook

Personal cookbook API. Track dishes you want to plan, cook, and serve.

## Setup

```bash
cp .env.development.example .env.development
npm install
npm run dev
```

The API listens on `PORT` (default 3000) and exposes everything under `/api`.

## Docker

```bash
docker build -t dishbook .
docker run --rm -p 3000:3000 --env-file .env.production dishbook
```

## Auth

- `POST /api/auth/register` — create a user account
- `POST /api/auth/login` — exchange username and password for a bearer token

## Dishes

All dishes routes require `Authorization: Bearer <token>`.

- `GET /api/dishes` — list the caller's dishes (optional `?status=` and `?query=`)
- `GET /api/dishes/:id` — fetch one dish by id
- `POST /api/dishes` — add a new dish
- `PATCH /api/dishes/:id/status` — move a dish to PLANNED, COOKING, or SERVED
- `DELETE /api/dishes/:id` — remove a dish

## Tests

```bash
npm test
npm run test:e2e
```

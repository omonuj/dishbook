# dishbook

Personal cookbook API. Track dishes you want to plan, cook, and serve.

## Auth

- `POST /auth/register` — create a user account
- `POST /auth/login` — exchange username and password for a bearer token

## Dishes

All dishes routes require `Authorization: Bearer <token>`.

- `GET /dishes` — list the caller's dishes
- `GET /dishes/:id` — fetch one dish by id
- `POST /dishes` — add a new dish

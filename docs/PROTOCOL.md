# Reverse Engineered Endpoints

## Authentication

POST /login

Headers

- Content-Type: application/x-www-form-urlencoded
- x-sveltekit-action: true

Body

email
password

---

## Meter Search

GET /portal/meters/search?q=&page=1

---

## Meter Geo

GET /portal/meters/{id}/geo

---

## Meter Consumption

GET /portal/meters/{id}/energy

Wrapped as:

GET /api/meters/{id}/consumption
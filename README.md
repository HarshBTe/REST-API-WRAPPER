# Flock Energy Legacy API Wrapper

A Node.js + Express REST API wrapper built by reverse engineering the Urja Operations Portal.

The project authenticates with the legacy web application, maintains a session using cookies, and exposes clean REST APIs for meter data.

---

## Features

- Reverse engineered legacy web portal
- Session-based authentication using CookieJar
- RESTful API design
- Meter listing
- Meter geolocation
- Meter consumption history
- Swagger API documentation
- Layered architecture (Routes → Controllers → Services → Client)
- Centralized error handling

---

## Tech Stack

- Node.js
- Express.js
- Axios
- axios-cookiejar-support
- tough-cookie
- Swagger UI
- dotenv

---

## Project Structure

```
src
│
├── client
│   └── urjaClient.js
├── config
│   └── axios.js
├── controllers
├── middleware
├── routes
├── services
├── app.js
└── server.js

swagger/
docs/
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file.

```env
PORT=5000

BASE_URL=https://urja-ops.flockenergy.tech

URJA_USERNAME=operator@urja.local
URJA_PASSWORD=urja-ops-2026
```

---

## Run the Project

Development

```bash
npm run dev
```

Production

```bash
npm start
```

---

## API Documentation

Swagger UI

```
http://localhost:5000/api/docs
```

---

## Available APIs

### Authentication

```
POST /api/auth/login
```

Authenticates with the legacy portal.

---

### Get Meters

```
GET /api/meters
```

Query Parameters

| Parameter | Description |
|----------|-------------|
| page | Page number |
| q | Search query |

Example

```
GET /api/meters?page=1&q=
```

---

### Get Meter Location

```
GET /api/meters/{id}/geo
```

Example

```
GET /api/meters/J100001/geo
```

---

### Get Meter Consumption History

```
GET /api/meters/{id}/consumption
```

Example

```
GET /api/meters/J100001/consumption
```

---

## Architecture

```
Client Request
        │
        ▼
Routes
        │
        ▼
Controllers
        │
        ▼
Services
        │
        ▼
Urja Client
        │
        ▼
Legacy Portal
```

---

## Authentication Flow

1. Login to legacy portal
2. Session cookie stored in CookieJar
3. Cookie reused for all subsequent requests
4. APIs transparently communicate with the legacy system

---

## Error Handling

Centralized Express error handler returns responses in the following format.

```json
{
  "success": false,
  "message": "Error message"
}
```

---

## Assumptions

- The legacy portal remains accessible.
- Session cookies remain valid during execution.
- Authentication is performed using the provided credentials.
- The wrapper does not modify data on the legacy system.

---

## Future Improvements

- Automatic session renewal
- Response caching
- Request logging
- Unit and integration tests
- Docker support
- CI/CD pipeline

---

## Author

Harsh Dubey
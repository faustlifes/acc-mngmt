# acc-mngmt

### This aap for accounting your resources/ingridients and inventarisation of production.

- dictionaries e.g.

|  name   |  price | quantity |
|---------|--------|----------|
| flour   |   18   |    25    |
|  sugar  |   4    |    5     |

---

## Monorepo Structure

This repository contains both the backend (NestJS REST API) and frontend (Angular) applications:

```
acc-mngmt/
  backend/   # NestJS REST API application
  frontend/  # Angular frontend application
```

### Getting Started

#### 1. Install dependencies

```
cd backend && npm install
cd ../frontend && npm install
```

#### 2. Run the backend (NestJS)

```
cd backend
npm run start:dev
```

The backend will start on http://localhost:3000 by default.

#### 3. Run the frontend (Angular)

```
cd frontend
npm start
```

The frontend will start on http://localhost:4200 by default.

#### 4. (Optional) Proxy API requests

To enable the Angular app to call the backend API without CORS issues, you can set up a proxy in `frontend/proxy.conf.json` and update `angular.json` accordingly.

---

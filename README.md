# Warehouse Management app

Thai-first desktop prototype and backend skeleton for warehouse management.

## Project structure

- `warehouse-mockup/` - main application UI (HTML/JS mockup with role-based access)
- `warehouse-backend/` - minimal Node backend (`server.js`, `schema.sql`, permissions)
- `warehouse-desktop-app/` - Electron wrapper and EXE build configuration

## Key features implemented

- Login required before entering app
- Role-based access control
- Registration restricted to `Warehouse Manager`
- Global logout button in top bar
- Thai-first UI labels
- Inventory, vendors, purchase, receiving, issue, delivery, reports
- Auto issue document number (`ISS-YYYYMMDD-XXX`)
- Local persistence with `localStorage`

## Run backend

```bash
cd warehouse-backend
node server.js
```

Health check: `http://localhost:4000/health`

## Run desktop app

```bash
cd warehouse-desktop-app
npm install
npm start
```

## Build EXE

```bash
cd warehouse-desktop-app
npm install
npm run dist
```

Output is generated in `warehouse-desktop-app/dist/`.

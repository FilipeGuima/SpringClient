# Programming 5 - Client

- **Name:** Filipe Kososki Guimaraes
- **KdG Email:** filipe.kososkiguimaraes@student.kdg.be
- **Student ID:** 0159206-29
- **Academic Year:** 2024-2025 (resit)
- **Group:** ACS201

## About

A separate frontend client for the Restaurant App Spring Boot backend. Built with npm, webpack, Bootstrap, and SCSS.

## Prerequisites

- Node.js (v18+)
- The Spring Boot backend running on `http://localhost:8080`

## Install and Run

```bash
npm install
npm start
```

This starts the webpack dev server at `http://localhost:9000`.

## Build for Production

```bash
npm run build
```

Output is generated in the `dist/` folder.

## Linting and Formatting

```bash
npm run lint
npm run format
```

## Features

### Search (Customers)
- Search customers by name and/or email
- Calls `GET /api/customers?name=&email=` on the backend
- Results displayed in a Bootstrap table, or a "no results" message

### Add (Menu Items)
- Add new menu items (name, price, calories, type)
- Calls `POST /api/menu-items` on the backend
- Shows success/error feedback without page refresh

### SPA Navigation
- Single HTML page with Search and Add sections
- Navigation toggles visibility using vanilla JavaScript (no Bootstrap JS plugins)

## SCSS Features Used
- **Variables:** Custom font stack, border radius, box shadow
- **Nesting:** Nested selectors for body, search results, add result
- **Mixins:** `card-style` mixin applied to both sections

## Bootstrap Customization
Bootstrap theme colors are customized via Sass variables before importing Bootstrap:
- `$primary: #2c6e49`
- `$success: #4c956c`
- `$danger: #e63946`

# Addis Eats

A responsive restaurant and food-ordering web application for exploring an Ethiopian-inspired menu, managing a shopping cart, placing demo orders, and administering dishes and orders.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://addis-eats-restaurant.vercel.app/)

## Overview

Addis Eats is built with React and Vite as a frontend food-ordering demo. It includes customer-facing menu and checkout flows, along with a separate browser-based admin dashboard.

All application data is stored locally in the browser. This project does not include a production backend or database.

## Live Demo

**Production:** [addis-eats-restaurant.vercel.app](https://addis-eats-restaurant.vercel.app/)

## Features

- Search dishes by name or ingredient
- Filter the menu by category
- View ingredients, ratings, preparation time, and spice level
- Manage a persistent shopping cart
- Save and remove favorite dishes
- Sign in with a local customer name and phone number
- Calculate delivery estimates and place demo orders
- View customer order history
- Switch between light and dark themes
- Manage dishes and update order statuses through the admin dashboard

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | Component-based interface |
| React Router 6 | Client-side routing |
| Vite 5 | Development server and build tooling |
| JavaScript ES6+ | Application behavior |
| CSS3 | Responsive layouts and themes |
| JSON | Seed menu data |
| Local Storage | Persistent demo data |

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Application Routes

| Route | Description |
|---|---|
| `/` | Home page |
| `/menu` | Searchable menu |
| `/menu/:id` | Dish details |
| `/cart` | Shopping cart |
| `/checkout` | Protected customer checkout |
| `/favorites` | Saved dishes |
| `/orders` | Order history |
| `/signin` | Customer sign-in |
| `/admin/login` | Admin sign-in |
| `/admin` | Admin dashboard |
| `/admin/menu` | Dish management |
| `/admin/orders` | Order management |

## Demo Admin Account

Open `/admin/login` and sign in with:

```text
Username: jacku
Password: 121921
```

The credentials are intended for local demonstration only. Customer sign-in also uses local demo data and does not connect to an authentication service.

## Data and Persistence

The initial menu is loaded from `public/menu-data.json`. The app uses browser storage to preserve demo state:

- `localStorage`: dishes, cart, favorites, orders, and customer session
- `sessionStorage`: admin session

Clearing browser storage restores the default menu and seeded demo orders.

## Project Structure

```text
public/
  images/             # Product and interface images
  menu-data.json      # Initial menu data
src/
  admin/              # Admin dashboard and authentication
  auth/               # Customer authentication
  cart/               # Cart state and interface
  checkout/           # Checkout and delivery estimate
  favorites/          # Favorite dishes
  menu/               # Home and menu pages
  orders/             # Order history and order state
  styles/             # Global and page styles
  theme/              # Theme provider and toggle
  App.jsx             # Application routes
  main.jsx            # React entry point and providers
```

## Deployment

The application is deployed on Vercel. To deploy another instance, connect the repository to Vercel and use:

```text
Build command: npm run build
Output directory: dist
```

## License

This project is available for educational and portfolio use.

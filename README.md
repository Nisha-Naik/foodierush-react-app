# 🍕 FoodieRush — Food Delivery App

A full-featured React food delivery web app built for VTU React Lab project.

## Features
- 🏠 **Home Page** — Hero section, category filter, food grid with search
- 🛒 **Cart** — Add/remove items, quantity control, promo code UI
- 💳 **Checkout** — 3-step flow: Address → Payment (UPI/Card/COD) → Confirm
- 📦 **Orders** — Order history with live status tracking
- 🔐 **Auth** — Sign up / Sign in with localStorage
- 👨‍💼 **Admin Dashboard** — Stats, revenue chart, order table, menu management

## Demo Credentials
- **User:** Register any email/password via Sign Up
- **Quick Demo:** Click "Demo User" button in login modal
- **Admin Access:** Email: `admin@foodierush.com` | Password: `admin123`

## Tech Stack
- React 18 (Hooks, Context API)
- Vite
- CSS (custom design system, no UI library)
- localStorage for data persistence

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## React Concepts Covered
- `useState` — local component state
- `useEffect` — side effects & localStorage sync
- `useContext` — global state (cart, auth, orders)
- `createContext` — AppContext provider
- Component composition & props
- Conditional rendering
- Event handling
- Array methods (map, filter, find, reduce)
- Custom hooks

## Project Structure
```
src/
├── components/
│   ├── Navbar.jsx / .css
│   ├── AuthModal.jsx / .css
│   └── Toast.jsx / .css
├── context/
│   └── AppContext.jsx
├── data/
│   └── foods.js
├── pages/
│   ├── Home.jsx / .css
│   ├── Cart.jsx / .css
│   ├── Checkout.jsx / .css
│   ├── Orders.jsx / .css
│   └── Admin.jsx / .css
├── App.jsx
├── App.css
└── main.jsx
```

---
Built with ❤️ — FoodieRush © 2025

# ShopReact 🛒

A beginner-friendly e-commerce product listing UI built with **React 18 + Vite**.  
Demonstrates functional components, props, `useState`, `useEffect`, and component-based architecture.

## Features

- 🔍 Live search across product name and description
- 🏷️ Category filter pills (Electronics, Clothing, Sports, etc.)
- ↕️ Sort by price (low→high / high→low) or best rated
- 🛒 Add to cart with quantity controls and running total
- ♥ Wishlist toggle per product
- 🚚 Free shipping threshold with live counter
- 🔔 Toast notifications on cart actions
- 📑 Browser tab title updates with cart count (`useEffect`)

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI library |
| Vite | Dev server & bundler |
| Plain CSS | Styling (no framework) |

## Project Structure

```
shopreact/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx          # ReactDOM entry point
    ├── App.jsx           # Root component — owns all state
    ├── index.css         # Global styles
    ├── data/
    │   └── products.js   # Product data array
    └── components/
        ├── Navbar.jsx        # Search bar + cart button
        ├── ProductCard.jsx   # Single product card
        ├── CartDrawer.jsx    # Slide-in cart panel
        └── Stars.jsx         # Star rating display
```

## React Concepts Used

| Concept | Where |
|---------|-------|
| `useState` | 7 state variables in `App` (cart, wishlist, search, category, sort, cartOpen, toast) |
| `useEffect` | Updates browser tab title whenever cart changes |
| `useCallback` | Memoises event handlers (addToCart, updateQty, toggleWishlist…) |
| Props | All child components receive data & handlers from `App` |
| Conditional rendering | Cart drawer, toast, badges, empty states |
| Derived state | `visibleProducts` computed from filter + sort — not stored in state |

## Getting Started

**Requirements:** Node.js 18+ installed on your machine.  
Download it from [nodejs.org](https://nodejs.org) if you don't have it.

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/shopreact.git
cd shopreact

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open **http://localhost:5173** in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at localhost:5173 |
| `npm run build` | Build production bundle into `/dist` |
| `npm run preview` | Preview the production build locally |

## License

MIT

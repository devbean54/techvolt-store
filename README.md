# ⚡ TechVolt Store

A production-ready electronics e-commerce application built with React 18, Vite, Tailwind CSS, and Zustand.

## Features

- 🛍️ **Product Catalog** — 12+ electronics products with categories, ratings, and badges
- 🔍 **Search & Filter** — Real-time search, category filters, and sorting
- 🛒 **Shopping Cart** — Persistent cart with quantity controls (Zustand + localStorage)
- 💳 **Checkout Flow** — Multi-step checkout: Cart → Shipping → Payment → Confirmation
- 🎟️ **Coupon Codes** — Try `TECHVOLT10` or `SAVE20`
- 📱 **Fully Responsive** — Mobile-first design
- 🎨 **Polished UI** — Smooth animations, hover effects, toast notifications

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool |
| React Router v6 | Client-side routing |
| Zustand | State management (cart, search) |
| Tailwind CSS | Styling |
| Lucide React | Icons |
| React Hot Toast | Notifications |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── components/
│   ├── cart/         # CartDrawer
│   ├── layout/       # Navbar, Footer, Layout
│   └── product/      # ProductCard, ProductGrid
├── data/
│   └── products.js   # Product catalog
├── pages/
│   ├── HomePage.jsx
│   ├── ProductsPage.jsx
│   ├── ProductDetailPage.jsx
│   ├── CartPage.jsx
│   └── NotFoundPage.jsx
├── store/
│   ├── cartStore.js   # Zustand cart store
│   └── searchStore.js # Zustand search/filter store
├── App.jsx
├── main.jsx
└── index.css
```

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

```
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
VITE_API_BASE_URL=http://localhost:8000/api
```

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag the dist/ folder to netlify.com/drop
```

### Docker
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
RUN npm install && npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
```

## Coupon Codes

| Code | Discount |
|------|---------|
| `TECHVOLT10` | 10% off |
| `SAVE20` | 20% off |

## License

MIT

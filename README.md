# ShopDirect Frontend (JavaScript)

A React e-commerce frontend built with Vite. This is the **pre-migration baseline** — all JavaScript, no TypeScript.

This repo serves as the migration target for the [ShopDirect Migration Orchestrator](https://github.com/raghavrajsah/shopdirect-migration). It represents a realistic legacy frontend codebase with ~44 JS/JSX files across components, pages, hooks, services, contexts, and utilities.

## Codebase characteristics

- **44 JS/JSX files** across 10 directories
- Untyped props and function parameters throughout
- Shared domain objects (Product, CartItem, Order, User) passed across files without type validation
- Inconsistent data shapes (e.g. `rating.count` vs `reviewCount`, `price` vs `pricing.base`)
- No TypeScript configuration, no type definitions, no `@types` packages
- Working app with mock data — `npm run dev` renders a functional e-commerce UI

## Running the app

```bash
npm install
npm run dev     # start dev server
npm test        # run tests (5 passing)
```

## Structure

```
src/
  components/   — 9 UI components (Navbar, ProductCard, CartDrawer, etc.)
  pages/        — 6 page components (Home, Cart, Checkout, Profile, etc.)
  hooks/        — 5 custom hooks (useCart, useAuth, useProducts, etc.)
  services/     — 6 service modules (apiClient, productService, etc.)
  contexts/     — 2 React contexts (CartContext, AuthContext)
  utils/        — 5 utility functions (formatPrice, debounce, etc.)
  constants/    — 2 constant files (routes, statuses)
  data/         — 1 mock data file
  tests/        — 6 test files
```

## Related repos

- [Migration Orchestrator](https://github.com/raghavrajsah/shopdirect-migration) — the CLI tool that automates the JS→TS migration
- [Migrated Frontend](https://github.com/raghavrajsah/shopdirect-frontend-migrated) — the output after running the three-phase migration

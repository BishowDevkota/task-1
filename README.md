# Boutique — E-Commerce Dashboard

A production-ready e-commerce dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Zustand**, integrating with the [Fake Store API](https://fakestoreapi.com).

---

## ✨ Features

### Core
- **SSR Product Listing** — Products fetched server-side with `?sort=asc|desc` via query params
- **SSR Product Detail Pages** — Dynamic routes `/products/[id]` with full server-side data fetching
- **Client-Side Filtering** — Category, price range (sliders + presets), and debounced search
- **Pagination** — 12 products per page with smart ellipsis pagination
- **Shopping Cart** — Full cart management (add, remove, update qty) with Zustand + localStorage persistence
- **Authentication** — Login via Fake Store API, cart gated behind auth
- **URL Query Params** — Filters reflected in URL for shareable links and browser back/forward

### Technical
- **TypeScript** throughout — all components, props, API responses, and store state are strongly typed
- **API Interceptor** — Reusable `api` wrapper with error handling, auth headers, and typed HTTP methods
- **SEO** — Metadata per page, JSON-LD structured data on product pages, `sitemap.ts`, `robots.ts`
- **Loading States** — Skeleton screens for product grid and detail pages
- **Error Boundaries** — Friendly error messages with optional retry

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout (Navbar + CartSidebar)
│   ├── page.tsx                # Homepage
│   ├── not-found.tsx           # 404 page
│   ├── sitemap.ts              # Dynamic sitemap
│   ├── robots.ts               # Robots.txt
│   ├── login/
│   │   └── page.tsx            # Login page (client)
│   ├── cart/
│   │   └── page.tsx            # Cart page (client)
│   └── products/
│       ├── page.tsx            # Products listing (SSR)
│       ├── loading.tsx         # Products skeleton
│       └── [id]/
│           ├── page.tsx        # Product detail (SSR)
│           └── loading.tsx     # Detail skeleton
│
├── components/
│   ├── layout/
│   │   └── Navbar.tsx
│   ├── cart/
│   │   └── CartSidebar.tsx
│   ├── products/
│   │   ├── ProductsClient.tsx  # Client filtering/pagination wrapper
│   │   ├── ProductCard.tsx
│   │   ├── ProductCardSkeleton.tsx
│   │   ├── ProductFiltersPanel.tsx
│   │   └── AddToCartButton.tsx
│   └── ui/
│       ├── StarRating.tsx
│       ├── Pagination.tsx
│       └── ErrorMessage.tsx
│
├── lib/
│   ├── api.ts                  # API interceptor + all endpoint methods
│   └── utils.ts                # Filtering, pagination, formatting helpers
│
├── store/
│   ├── cartStore.ts            # Zustand cart (persisted)
│   └── authStore.ts            # Zustand auth (persisted)
│
├── hooks/
│   └── useCartSidebar.ts       # Cart sidebar open/close state
│
└── types/
    └── index.ts                # All TypeScript types
```

---

## 🔑 Demo Credentials

The login page pre-fills demo credentials from the Fake Store API:
- **Username:** `mor_2314`
- **Password:** `83r5^_`

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 15 (App Router) | Framework with SSR/RSC |
| TypeScript | Full type safety |
| Tailwind CSS | Utility-first styling |
| Zustand | Cart + auth state management |
| Native `fetch` | API calls (no Axios) |
| Fake Store API | Product/auth data source |

---

## 📋 API Endpoints Used

| Method | Endpoint | Usage |
|--------|----------|-------|
| GET | `/products?sort=asc\|desc` | SSR product listing |
| GET | `/products/:id` | SSR product detail |
| GET | `/products/categories` | Category filter options |
| POST | `/auth/login` | Authentication |
| GET | `/users` | Fetch user profile post-login |

# Leegality - Frontend Engineer Assessment

A simple e-commerce **Product Listing & Detail** application built with React, consuming the [DummyJSON Products API](https://dummyjson.com/docs/products). The UI follows the provided Amazon-style mockups with a dark header, left filter sidebar, product grid, and product detail page.

## Demo

Run locally with the setup below. Deploy to Vercel/Netlify and add your live URL here.

## Setup Instructions

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
# Clone the repository
git clone <your-repo-url>
cd Frontend-assignment

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Features

### Product Listing Page (`/`)

- **Left sidebar filters**
  - Categories (fetched from `/products/categories`)
  - Price range (Min / Max with Apply button)
  - Brands (extracted from fetched products, multi-select)
- **Product grid** with image, title, price, and star rating
- **Pagination** (8 products per page, client-side)
- **Combined filtering** — all filters work together
- **Pagination resets** when any filter changes
- Loading and error states

### Product Detail Page (`/product/:id`)

- Product image (with image gallery pagination when multiple images exist)
- Title, price, rating, description, brand, category
- Reviews section from API data
- **Back button** returns to listing with previously applied filters preserved

### Header

- Search bar (navigates to listing with search filter)
- Cart, notifications, and profile icons (visual only)

## Assumptions

1. **Client-side filtering** — All 100 DummyJSON products are fetched once (`limit=100`), then filtered and paginated on the client. This ensures category, brand, price, and search filters combine correctly without multiple API round-trips.
2. **Filter persistence** — Filter state is stored in URL search params (e.g. `/?categories=smartphones&brands=Apple&page=2`). Navigating to a product passes the current listing URL via router state; the Back button restores filters exactly.
3. **Price range** — Requires clicking **Apply** (matches the mockup). Category and brand filters update immediately on checkbox change.
4. **Brands** — Derived from the full product dataset since DummyJSON has no dedicated brands endpoint.
5. **Header icons** — Cart, notifications, and profile are decorative (not in scope).
6. **Product titles** — Shown as returned by the API (DummyJSON uses full titles like "iPhone 9", not generic labels from the mockup).

## Architectural Decisions

| Area | Decision |
|------|----------|
| **Framework** | React 19 + TypeScript + Vite |
| **Routing** | React Router v7 with URL-based filter state |
| **Styling** | Plain CSS with CSS variables (no UI library) |
| **API layer** | Dedicated `src/api/products.ts` with typed responses |
| **Components** | Reusable: `Header`, `ProductCard`, `FilterSidebar`, `Pagination`, `StarRating`, `LoadingSpinner`, `ErrorMessage` |
| **State** | URL search params for filters; local state for API data and loading/error |
| **Folder structure** | `api/`, `components/`, `hooks/`, `pages/`, `types/`, `utils/` |

## API Endpoints Used

- `GET https://dummyjson.com/products?limit=100`
- `GET https://dummyjson.com/products/categories`
- `GET https://dummyjson.com/products/{id}`

## Improvements (Given More Time)

- Server-side pagination with `limit` / `skip` for larger catalogs
- Debounced search input
- Unit and integration tests (Vitest + React Testing Library)
- Accessibility audit (ARIA, keyboard navigation, focus management)
- Skeleton loading placeholders instead of spinner
- Mobile filter drawer with overlay
- Sort options (price, rating, name)
- Add to cart functionality
- Error boundaries for graceful failure handling
- CI/CD pipeline and deployed demo on Vercel

## Project Structure

```
src/
├── api/
│   └── products.ts          # API fetch functions
├── components/
│   ├── ErrorMessage.tsx
│   ├── FilterSidebar.tsx
│   ├── Header.tsx
│   ├── LoadingSpinner.tsx
│   ├── Pagination.tsx
│   ├── ProductCard.tsx
│   └── StarRating.tsx
├── hooks/
│   └── useFilterParams.ts   # URL-based filter state
├── pages/
│   ├── ProductDetailPage.tsx
│   └── ProductListingPage.tsx
├── types/
│   └── product.ts
├── utils/
│   └── filters.ts           # Filter & pagination logic
├── App.tsx
├── index.css
└── main.tsx
```

## License

This project was created as a frontend engineering assessment submission.

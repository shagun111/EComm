# Ecommerce Backend (Phase-1)

## Setup
- Copy `.env.example` to `.env` and set `MONGO_URI`
- Install: `npm install`
- Seed DB: `npm run seed`
- Run: `npm run dev` (requires nodemon) or `npm start`

## Endpoints
- GET /api/products?page=1&limit=20&category=Books&minPrice=10&maxPrice=100&q=search
- GET /api/products/categories/list

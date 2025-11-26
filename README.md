# Ecommerce Phase-1 (React frontend + Node.js + MongoDB backend)

## What is included
- backend/: Express.js + Mongoose API with product model and seed script
- frontend/: React app (create-react-app style) with product listing, filters, pagination

## Quick start (local)
1. Install MongoDB and make sure it's running.
2. Backend:
   - cd backend
   - cp .env.example .env && edit MONGO_URI if needed
   - npm install
   - npm run seed   # creates sample products
   - npm start
3. Frontend:
   - cd frontend
   - npm install
   - create a `.env` file with: REACT_APP_API_BASE=http://localhost:5000
   - npm start

## Git & Deployment
- Create a GitHub repo and push the entire folder.
- Optionally deploy backend to Render/Heroku and frontend to Vercel/Netlify.

## Notes
- The seed script creates 120 sample products across multiple categories so you can page and filter.
- This Phase-1 focuses on product listing, filters, and paging only as requested.

# Deployment Guide for MERN Inventory System

This guide explains how to deploy your MERN stack application. Since I cannot directly deploy to a live server for you, follow these steps to deploy to free platforms like Render or Vercel.

## Prerequisites
- GitHub Account
- MongoDB Atlas Account (for cloud database)

## 1. Database Deployment (MongoDB Atlas)
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas/database).
2. Create a database user and allow access from anywhere (0.0.0.0/0).
3. Get your connection string (URI). It looks like: `mongodb+srv://<username>:<password>@cluster0.mongodb.net/inventory?retryWrites=true&w=majority`.

## 2. Backend Deployment (Render)
1. Push your code to a GitHub repository.
2. Sign up on [Render](https://render.com/).
3. Create a new **Web Service**.
4. Connect your GitHub repo.
5. Settings:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
6. **Environment Variables**:
   - `MONGO_URI`: Your MongoDB Atlas connection string.
   - `PORT`: `10000` (Render usually sets this, but good to have).
7. Deploy. You will get a URL like `https://inventory-server.onrender.com`.

## 3. Frontend Deployment (Vercel)
1. Sign up on [Vercel](https://vercel.com/).
2. Import your GitHub repo.
3. Settings:
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. **Environment Variables**:
   - You need to point your React app to the live backend.
   - Update `client/src/pages/Home.jsx`, `AddProduct.jsx`, `EditProduct.jsx` to use the Render URL instead of `localhost:5000`.
   - *Better approach*: Create a `.env` file in client and use `import.meta.env.VITE_API_URL`.

## Local Execution
To run locally:
1. **Backend**:
   ```bash
   cd server
   npm install
   npm run dev
   ```
2. **Frontend**:
   ```bash
   cd client
   npm install
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

# E-Commerce Deployment Guide

## **Quick Overview**
- **Backend**: Node.js/Express → Render
- **Frontend**: React → Vercel  
- **Database**: PostgreSQL → Render

---

## **Part 1: Deploy Backend to Render**

### Step 1: Connect GitHub
1. Push your code to GitHub (if not already done)
2. Go to [render.com](https://render.com)
3. Sign up with GitHub
4. Connect your GitHub account

### Step 2: Create Web Service for Backend
1. Click **"New +"** → **"Web Service"**
2. Select your GitHub repo
3. **Configure:**
   - **Name**: ecom-backend
   - **Root Directory**: `backend`
   - **Runtime**: Node.js
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Production

### Step 3: Add Environment Variables in Render
In the Web Service settings, go to **Environment** and add:
```
DB_HOST=your_postgres_host
DB_PORT=5432
DB_NAME=your_postgres_db_name
DB_USER=your_postgres_user
DB_PASSWORD=your_postgres_password
NODE_ENV=production
JWT_SECRET=your_secret_key_here_change_this
```

### Step 4: Get Your Backend URL
After deployment, you'll get a URL like: `https://ecom-backend.onrender.com`
**Copy this! You'll need it for the frontend.**

---

## **Part 2: Deploy Frontend to Vercel**

### Step 1: Prepare Frontend
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub

### Step 2: Import Project
1. Click **"New Project"**
2. Select your GitHub repository
3. **Configure:**
   - **Framework: React**
   - **Root Directory**: `.` (root)
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

### Step 3: Add Environment Variables
Add this before deploying:
```
REACT_APP_API_URL=https://ecom-backend.onrender.com/api
```
(Replace with your actual Render backend URL)

### Step 4: Deploy
Click **"Deploy"** and wait for it to complete!

---

## **Part 3: Database Setup on Render**

### Option A: Use Render PostgreSQL
1. Go to Render Dashboard
2. **"New +"** → **"PostgreSQL"**
3. Configure and note the connection string
4. Run your SQL migrations using the connection string

### Option B: Use External Database (Recommended if you already have one)
Just add the connection details to environment variables in Render Web Service

---

## **Testing Your Deployment**

1. Visit your Vercel frontend URL
2. It should connect to your Render backend
3. Test sign-up, products, cart, orders

---

## **Troubleshooting**

| Issue | Solution |
|-------|----------|
| API calls failing | Check REACT_APP_API_URL is correct in Vercel |
| Database connection error | Verify DB credentials in Render environment variables |
| CORS error | Check backend CORS is enabled |
| Build fails | Check backend/package.json has all dependencies |


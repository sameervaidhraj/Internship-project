# Deployment Guide

## Frontend on Vercel

1. Import the `frontend` folder as a Vercel project.
2. Set `VITE_API_URL` to your Render backend URL, for example `https://sameer-portfolio-api.onrender.com/api`.
3. Deploy the project.

## Backend on Render

1. Import the `backend` folder as a Render Web Service.
2. Use `npm install` as the build command.
3. Use `npm start` as the start command.
4. Set the environment variables from `backend/.env.example`.
5. Point `MONGODB_URI` to your MongoDB Atlas connection string.

## Database on MongoDB Atlas

1. Create a cluster.
2. Create a database user and whitelist your deployment IP or allow access from Render.
3. Copy the connection string into `MONGODB_URI`.

## Optional Custom Domain

- Point the domain to Vercel for the frontend.
- Configure the backend API URL in the frontend environment variables.
- Enable HTTPS through the hosting providers.

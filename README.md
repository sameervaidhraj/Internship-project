# Sameer Vaidhraj Portfolio

A premium full-stack personal portfolio for Sameer Vaidhraj, built with React, Express, and MongoDB.

## Stack

- Frontend: React, TypeScript, Vite, React Router, Framer Motion
- Backend: Node.js, Express.js, Mongoose, JWT, bcrypt
- Database: MongoDB Atlas
- Deployment: Vercel for frontend, Render for backend

## Features

- Dark and light themes
- Animated hero and section transitions
- Projects fetched from MongoDB with search, filtering, sorting, and pagination
- Certifications and testimonials managed from the database
- Contact form with validation and MongoDB storage
- JWT-based admin login for content management
- SEO metadata and social cards

## Local Setup

1. Install dependencies in the root, backend, and frontend projects.
2. Set backend environment variables from `backend/.env.example`.
3. Start the backend and frontend dev servers.

## Environment Variables

See [backend/.env.example](backend/.env.example) and [frontend/.env.example](frontend/.env.example).

## Documentation

- [API reference](docs/API.md)
- [Deployment guide](docs/DEPLOYMENT.md)
- [Admin setup guide](docs/ADMIN.md)

## Deployment

- Frontend: deploy the [frontend](frontend) folder to Vercel
- Backend: deploy the [backend](backend) folder to Render
- Database: connect MongoDB Atlas using the backend connection string

## Resume

Place the resume PDF in [frontend/public/resume.pdf](frontend/public/resume.pdf) to enable the download and preview links.

# REST API Documentation

Base URL: `http://localhost:5000/api`

## Auth

### POST /auth/login
Body:
```json
{ "email": "admin@example.com", "password": "ChangeMe123!" }
```

### POST /auth/register
Body:
```json
{ "name": "Admin", "email": "admin@example.com", "password": "ChangeMe123!" }
```

## Projects

### GET /projects
Query params: `search`, `category`, `tech`, `sort`, `page`, `limit`, `featured`

### POST /projects
Requires Bearer token.

### PUT /projects/:id
Requires Bearer token.

### DELETE /projects/:id
Requires Bearer token.

## Certifications

### GET /certifications
### POST /certifications
### PUT /certifications/:id
### DELETE /certifications/:id

## Testimonials

### GET /testimonials
### POST /testimonials
### PUT /testimonials/:id
### DELETE /testimonials/:id

## Contact

### POST /contact
Body:
```json
{ "name": "Sameer", "email": "sameer@example.com", "subject": "Hello", "message": "Let's connect." }
```

### GET /contact
Requires Bearer token.

## Portfolio

### GET /portfolio
Returns profile, stats, skills, and experience blocks for the landing page.

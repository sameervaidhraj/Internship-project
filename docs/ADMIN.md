# Admin Credentials Setup

## Default Local Credentials

- Email: `admin@example.com`
- Password: `ChangeMe123!`

These values come from `backend/.env.example` and should be replaced before production deployment.

## Create a New Admin

1. Update `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the backend environment file.
2. Run the seed script if you want to recreate the initial admin and starter content.
3. Use the `/admin` route in the frontend to log in.

## Production Notes

- Use a strong random `JWT_SECRET`.
- Change the admin password after the first login.
- Protect the deployed admin route with your hosting platform controls if needed.

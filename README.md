# Smart Timetable System

A full-stack faculty, administration, student, and timetable management system built with Node.js, Express, MongoDB, and plain HTML/CSS/JavaScript.

## Features

- Admin and faculty authentication
- Subject and workload management
- Faculty preference collection and approval
- Timetable generation and timetable drafts
- Student timetable access
- Absence and substitution management
- Faculty availability monitoring

## Run Locally

```powershell
npm install
npm start
```

Open http://localhost:3000.

For MongoDB, set `MONGO_URI` in `.env`. Without `MONGO_URI`, the server uses `mongodb://127.0.0.1:27017/loginapp`.

## Tests

```powershell
npm test
```

## Production Deployment

The included `render.yaml` configures deployment on Render.

Configure these Render environment variables:

- `MONGO_URI`: MongoDB Atlas connection string
- `FRONTEND_URL`: Public HTTPS URL of the deployed site
- `EMAIL_USER`: Optional Gmail account used for notifications
- `EMAIL_PASSWORD`: Optional Gmail app password

Do not commit real database credentials or email passwords.

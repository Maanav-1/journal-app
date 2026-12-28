# Reflect: Journal App

A journaling app that labels the mood of each entry with Gemini and adds them up on a mood board.

**Live:** https://journal-maanav.vercel.app. The backend sleeps when nobody is using it, so the first login can take a few minutes.

![The dashboard, with a mood board and journal entries labelled positive, negative or neutral](docs/dashboard.png)

*The dashboard, shown with sample entries.*

## What it does

- Sign up with a username and password, or with GitHub
- Write, edit, search and delete journal entries
- Label each entry positive, negative or neutral, and sum them up on a mood board
- Email a weekly mood summary to users who have it enabled
- Give admins a page that lists users and their roles

## How it works

- **Mood:** when an entry is created, the backend asks Gemini for one word (positive, negative or neutral) and stores it with the entry. If Gemini fails, the entry is still saved and marked unknown. Editing an entry keeps its first label.
- **Weekly email:** a scheduled job runs every Sunday at midnight and emails the week's mood counts to users whose `sentimentAnalysis` flag is set. The app has no switch for this yet, so the flag is set in the database.
- **Rate limiting:** login allows 5 attempts per IP address every 15 minutes, counted in Redis by a custom `@RateLimit` annotation ([`RateLimitAspect.java`](backend/src/main/java/com/chellanim/journalApp/aspect/RateLimitAspect.java)).
- **Sign-in:** JWT, with a username and password or GitHub OAuth2.

## Structure

| Folder | What it is | Hosted on |
|---|---|---|
| [`frontend`](frontend) | React, TypeScript, Vite, Tailwind CSS | Vercel |
| [`backend`](backend) | Spring Boot 3, MongoDB, Redis, Gemini | Render (Docker) |

Each host builds only its own folder, which is set as the **Root Directory** in its settings. Pushing to `main` deploys both.

## Run it

**Backend** (Java 17, runs on port 8080)

```bash
cd backend
./mvnw spring-boot:run
```

Set these environment variables first:

| For | Variables |
|---|---|
| Logins | `PROJECT_JWT_SECRET` (Base64, at least 32 bytes) |
| GitHub sign-in | `SPRING_SECURITY_OAUTH2_CLIENT_REGISTRATION_GITHUB_CLIENT_ID`, `SPRING_SECURITY_OAUTH2_CLIENT_REGISTRATION_GITHUB_CLIENT_SECRET` |
| MongoDB | `SPRING_DATA_MONGODB_URI`, `SPRING_DATA_MONGODB_DATABASE` |
| Redis | `SPRING_DATA_REDIS_HOST`, `SPRING_DATA_REDIS_PORT`, `SPRING_DATA_REDIS_PASSWORD` |
| Gemini | `GEMINI_API_KEY`, `GEMINI_API_URL` (the full `generateContent` address) |
| Email | `SPRING_MAIL_HOST`, `SPRING_MAIL_PORT`, `SPRING_MAIL_USERNAME`, `SPRING_MAIL_PASSWORD` |

**Frontend** (Node.js 20.19+ or 22.12+)

```bash
cd frontend
npm install
npm run dev
```

The frontend calls the live backend. To use a local one, change `baseURL` in `frontend/src/api/axios.ts`. The backend already accepts requests from `http://localhost:5173`. GitHub sign-in also has fixed addresses in `AuthPage.tsx` and `OAuth2SuccessHandler.java`.

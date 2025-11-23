# FilmPulse AI Project Requirements Document (PRD)

## 1. Project Overview

FilmPulse AI is a modern, full-stack web application designed to help film enthusiasts discover, review, and interact around movies in one polished platform. It solves the problem of fragmented film information—reviews, ratings, news summaries, and personalized recommendations—by centralizing content in a visually consistent, interactive environment. Key AI-driven services (recommendations, news summarization, comment moderation) deliver fresh insights without forcing users to visit multiple sites or sift through noisy data.

This project is being built to provide a seamless, Apple-inspired user experience—complete with glassmorphism, smooth animations, and dark/light theming—while leveraging cutting-edge technologies like React + Vite, Express + Node, Supabase Auth, Drizzle ORM, and Google’s Gemini API. Our success criteria include fast load times, rock-solid security, high availability, and strong user engagement metrics (e.g., average session length, review submissions, daily active users).

## 2. In-Scope vs. Out-of-Scope

### In-Scope (Version 1)
- User registration, login, and session management via Supabase Auth (email/password + social login flows).
- Separate user dashboard ("My Favorites", watchlists, personal recommendations) and admin dashboard (content moderation, analytics).
- Film catalog CRUD operations: list, search, filter, and view detailed film pages.
- User reviews and ratings: submit, edit, delete, and display reviews.
- AI-powered features:
  - **Recommendations**: personalized film suggestions via Google Gemini API.
  - **News Summarization**: brief, AI-generated digests of film news articles.
  - **Comment Moderation**: automatic content checks to filter offensive or spammy reviews.
- Responsive, component-driven UI using React, Tailwind CSS, shadcn/ui, and Framer Motion for animations.
- Light/dark theming with next-themes and persistent theme choice.
- PostgreSQL database managed through Drizzle ORM (type-safe schemas for users, films, reviews, etc.).
- Containerized frontend and backend with Docker & docker-compose for easy local development and deployment.

### Out-of-Scope (Later Phases)
- Native mobile apps (iOS/Android).
- Multi-language support and localization.
- Offline access or progressive web app features.
- Advanced analytics dashboards (beyond basic metrics).
- Third-party film database integrations (e.g., TMDB API)—initial data will be seeded manually or via custom scripts.
- Recommendation tuning (e.g., A/B testing of AI prompts).

## 3. User Flow

A new visitor lands on the FilmPulse AI homepage, where they can browse a featured film carousel and top-rated reviews. They click “Sign Up,” register with email/password (or use Google/OAuth), and then are redirected to their personal dashboard. Here they see a welcome message, their watchlist (initially empty), and “Suggested for You” films powered by the AI recommendation engine.

From the dashboard, the user searches for a movie title via the search bar. On the film’s detail page, they read the synopsis and AI-generated news summary, check peer reviews, and add the movie to their watchlist. After watching, they return to submit a review—this triggers the comment moderation service, and once approved, the review appears under the film’s reviews section. An admin user can log in to the admin dashboard to view moderation queues, user analytics, and manage content.

## 4. Core Features

- **Authentication & Authorization**: Secure Supabase Auth integration with role-based access (user vs. admin).
- **User Dashboard**: Personalized recommendations, watchlist management, favorites list.
- **Admin Dashboard**: Content moderation queue, basic analytics (user sign-ups, review counts), user management.
- **Film Catalog**: CRUD for film records, search/filter by genre, year, rating.
- **Reviews & Ratings**: Submit, edit, delete reviews; display average rating and review list.
- **AI Services**:
  - **Recommendations** endpoint (`POST /api/recommendations`).
  - **News Summarization** endpoint (`POST /api/summarize`).
  - **Moderation** middleware for reviews (`POST /api/reviews`).
- **UI Components**: shadcn/ui library customized for Apple design, Tailwind utilities, Framer Motion animations.
- **Theming**: next-themes for dark/light mode with user preference persistence.
- **Data Layer**: Drizzle ORM schemas for users, sessions, films, reviews, likes, watchlists.
- **Containerization**: Dockerfiles for frontend and backend, `docker-compose.yml` for local development.

## 5. Tech Stack & Tools

- Frontend: React 19 + TypeScript, Vite, Tailwind CSS v4, shadcn/ui, Framer Motion, next-themes.
- Backend: Node.js (v20+), Express.js, TypeScript.
- Authentication: Supabase Auth (email/password, OAuth).
- Database: PostgreSQL hosted on Supabase, managed with Drizzle ORM.
- AI Integration: Google Gemini API (for recommendations, summarization, moderation).
- Containerization & Deployment: Docker, docker-compose; target platforms: Railway/Render.
- Testing (Later): Vitest for unit tests, Playwright or Cypress for E2E.
- Dev Tools: VSCode with Cursor/Windsurf (optional), GitHub Actions for CI/CD.

## 6. Non-Functional Requirements

- **Performance**: 
  - Page load time < 1 second on 3G simulated network.
  - API response time < 200 ms for core endpoints under normal load.
- **Security**:
  - Use HTTPS for all traffic.
  - Secure storage of API keys via environment variables.
  - Input validation and sanitization (prevent XSS, SQL injection).
- **Compliance**: Basic GDPR compliance (data deletion on request, privacy policy link).
- **Usability**:
  - Responsive design (mobile/desktop).
  - WCAG 2.1 AA–level accessibility for key interactions.
- **Reliability**: 99% uptime for core services.

## 7. Constraints & Assumptions

- **Dependencies**:
  - Google Gemini API availability and rate-limit constraints.
  - Supabase free-tier limits (e.g., row count, concurrent connections).
  - Docker runtime installed on developer machines.
- **Assumptions**:
  - Film data will be seeded manually or via scripts—no external film API integration in v1.
  - Users have modern browsers (Chrome, Firefox, Safari) supporting ES2022.
  - Admin roles are assigned manually (no self-service role upgrade).

## 8. Known Issues & Potential Pitfalls

- **API Rate Limits**: Gemini API may throttle requests—implement exponential backoff and caching for recommendations.
- **Database Connection Pooling**: Supabase’s free tier limits connections—use a pooler or limit concurrent requests.
- **Docker Image Size**: Large Node modules can bloat images—use multi-stage builds to keep images lean.
- **Schema Migrations**: Drizzle ORM migrations are new—ensure migrations run smoothly across environments.
- **Authentication Switch-Over**: Replacing Better Auth with Supabase Auth requires careful testing of session flows and token refresh.

---

This PRD lays out a clear, concrete plan for FilmPulse AI’s first release. All functional and non-functional requirements, along with constraints and potential pitfalls, are documented to guide AI-driven subsequent deliverables (Tech Stack Document, Frontend Guidelines, Backend Structure, etc.) without ambiguity.
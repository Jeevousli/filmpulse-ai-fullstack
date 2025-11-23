# FilmPulse AI - Backend Structure Document

## 1. Backend Architecture

This backend is built as a standalone Node.js service using Express.js. We follow a clear separation of concerns and a layered structure:

- **Express.js Framework**: Handles HTTP requests, routing, and middleware.
- **Service Layer**: Encapsulates business logic (e.g., calling Google Gemini APIs, moderating content, generating recommendations).
- **Controller Layer**: Receives incoming HTTP requests, invokes services, and sends JSON responses.
- **Data Access Layer**: Uses Drizzle ORM to interact with a PostgreSQL database.
- **Design Patterns**:
  - **MVC-inspired** layering (controllers, services, data access)
  - **Dependency Injection** for swapping implementations (e.g., mock services during testing)
  - **Stateless API** design so that horizontal scaling is straightforward

How this supports our goals:
- **Scalability**: Each instance is stateless. We can run multiple Docker containers behind a load balancer.
- **Maintainability**: Layered code and strong TypeScript typing make it easy to locate and update functionality.
- **Performance**: Lightweight Express core, optimized database queries via Drizzle, and optional caching layers ensure low latency.

## 2. Database Management

We use a relational SQL database with these technologies:

- **Database Type**: SQL (PostgreSQL)
- **Hosting**: Supabase (managed PostgreSQL instance)
- **ORM**: Drizzle ORM v2

Data practices:
- **Schema Migrations**: Managed via Drizzle’s migration system to version control schema changes.
- **Indexes**: Applied on key columns (user IDs, film IDs) to speed up lookups.
- **Connection Pooling**: Configured by Drizzle to reuse database connections and improve throughput.
- **Backup & Recovery**: Rely on Supabase automated daily backups and point-in-time recovery.

## 3. Database Schema

The database contains these main tables and their key columns:

• **users**
  - id (UUID, primary key)
  - email (unique)
  - name
  - role (enum: `user`, `admin`)
  - created_at, updated_at

• **sessions**
  - id (UUID)
  - user_id (foreign key to users)
  - expires_at

• **films**
  - id (UUID)
  - title
  - description
  - release_date
  - poster_url
  - created_at, updated_at

• **genres**
  - id (UUID)
  - name

• **film_genres** (join table)
  - film_id (foreign key)
  - genre_id (foreign key)

• **reviews**
  - id (UUID)
  - film_id (foreign key to films)
  - user_id (foreign key to users)
  - rating (integer)
  - comment
  - created_at

• **likes**
  - id (UUID)
  - review_id (foreign key)
  - user_id (foreign key)

• **watchlists**
  - id (UUID)
  - user_id (foreign key)
  - film_id (foreign key)

If you prefer raw SQL (PostgreSQL) for table creation, here is an example for two tables:

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  role TEXT NOT NULL DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE films (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  release_date DATE,
  poster_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
```  
(Additional tables follow the same pattern.)

## 4. API Design and Endpoints

We follow a RESTful design. All endpoints respond with JSON and use standard HTTP status codes.

**Authentication**
- `POST /api/auth/register` — Register a new user via Supabase Auth
- `POST /api/auth/login` — Log in, returns a JWT
- `POST /api/auth/logout` — Invalidate the session

**User Profile**
- `GET /api/users/me` — Get current user profile
- `PATCH /api/users/me` — Update profile fields

**Films**
- `GET /api/films` — List all films (supports pagination and filtering)
- `GET /api/films/:id` — Get details for one film
- `POST /api/films` — **Admin only**, add a new film
- `PATCH /api/films/:id` — **Admin only**, update film data
- `DELETE /api/films/:id` — **Admin only**, remove a film

**Genres**
- `GET /api/genres` — List genres

**Reviews**
- `GET /api/films/:id/reviews` — Get reviews for a film
- `POST /api/films/:id/reviews` — Submit a review (invokes Gemini moderation)
- `DELETE /api/reviews/:id` — **Admin or owner**, delete a review

**Likes & Watchlist**
- `POST /api/reviews/:id/like` — Like or unlike a review
- `GET /api/users/me/watchlist` — View watchlist
- `POST /api/users/me/watchlist/:filmId` — Add film
- `DELETE /api/users/me/watchlist/:filmId` — Remove film

**AI Services**
- `POST /api/recommendations` — Returns personalized film suggestions
- `POST /api/summarize` — Summarize a given article

## 5. Hosting Solutions

We run everything in Docker containers, deployed to a managed cloud platform:

- **Cloud Provider**: Railway or Render
- **Containers**: Two services (frontend and backend) built from separate Dockerfiles, orchestrated via GitHub Actions and a simple `docker-compose.yml` for local development.
- **Database**: Supabase (external managed PostgreSQL)

Benefits:
- **Reliability**: Railway/Render provide automatic health checks and restarts.
- **Scalability**: Horizontal scaling by increasing container replicas.
- **Cost-Effectiveness**: Pay-as-you-go plans, free tiers for testing.

## 6. Infrastructure Components

- **Load Balancer**: Provided by the cloud platform to distribute traffic across containers.
- **Reverse Proxy**: NGINX inside the backend container handles SSL termination and routing.
- **Caching**: In-memory caching via a simple Node.js LRU cache for AI responses; future extension could use Redis.
- **CDN**: Static assets (images, JS bundles) served via the platform’s built-in CDN or an external provider like Cloudflare.

These work together to ensure low latency, high availability, and a consistent user experience.

## 7. Security Measures

- **Authentication & Authorization**
  - Supabase Auth issues JWTs stored in HTTP-only cookies
  - Role-based access checks in Express middleware (e.g., `admin` vs `user`)
- **Data Encryption**
  - TLS enforced for all HTTP traffic
  - Supabase encrypts data at rest
- **Input Validation & Sanitization**
  - `express-validator` for request bodies and query parameters
  - Helmets middleware for setting secure HTTP headers
- **Secrets Management**
  - Environment variables for API keys (Gemini, Supabase)
  - No keys checked into source control
- **Compliance**
  - GDPR-ready: user data deletion endpoints, audit logs

## 8. Monitoring and Maintenance

- **Logging**: Winston logs structured JSON to stdout, consumed by the platform’s log aggregator
- **Error Tracking**: Sentry for runtime exceptions and performance tracing
- **Metrics**: Expose Prometheus-style metrics endpoint; visualize via Grafana (optional)
- **CI/CD**
  - GitHub Actions runs tests, builds Docker images, and deploys on merge to `main`
- **Maintenance**
  - Regular dependency updates via Dependabot
  - Monthly schema review and optimization
  - On-call rotations for incident response

## 9. Conclusion and Overall Backend Summary

FilmPulse AI’s backend is a modern, containerized Node.js service that uses Express.js, Supabase Auth, Drizzle ORM with PostgreSQL, and Google Gemini AI integrations. It is designed for:

- **Scalability**: Stateless services easily scaled via containers
- **Maintainability**: Layered architecture and strong typing
- **Performance**: Optimized database queries and caching
- **Security**: End-to-end encryption, role-based access, and input validation

This setup aligns closely with the project’s goals: delivering rich, AI-powered film recommendations and reviews within a secure, reliable, and user-friendly platform. Unique strengths include type-safe data modeling via Drizzle ORM and seamless AI service integration, positioning FilmPulse AI for rapid feature growth and operational excellence.
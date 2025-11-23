# FilmPulse AI — Tech Stack Document

This document explains the technologies chosen for the FilmPulse AI project in everyday language. It’s designed so that anyone—technical or not—can understand why each tool or framework was picked, and how it contributes to the overall experience.

## 1. Frontend Technologies

We built the user-facing part of the app with modern tools that ensure fast loading, consistent styling, and easy feature additions.

- React 19 + TypeScript
  • A popular library for building interactive web pages. TypeScript adds type checking, which helps catch mistakes early.
  • Provides component-based structure, so we can break the UI into reusable pieces (buttons, cards, forms).

- Vite
  • A fast build tool and development server that makes page reloading nearly instant as you code.
  • Helps us ship updates quickly and keeps the developer experience smooth.

- Tailwind CSS v4
  • A utility-first styling approach that lets us write concise CSS classes in our markup.
  • Ensures a consistent look and feel without writing long custom style sheets.

- shadcn/ui
  • A ready-made component library built on top of Tailwind CSS.
  • We customize these components to match the desired Apple-style design (glass morphism, rounded corners, refined color palettes).

- next-themes
  • Manages light and dark mode across the entire app.
  • Remembers user preferences and toggles themes without page reloads.

- Framer Motion
  • A library for smooth animations and micro-interactions.
  • Adds polish to transitions (modals opening, list items appearing) and makes the app feel alive.

## 2. Backend Technologies

The server side handles data storage, user authentication, and AI integrations. It’s built to be reliable, secure, and easy to extend.

- Node.js + Express.js
  • A widely used server platform (Node.js) paired with a minimal web framework (Express.js).
  • Handles HTTP requests, routes, and middleware to process data and talk to the database.

- Drizzle ORM + PostgreSQL (via Supabase)
  • Drizzle ORM gives us a clear, type-safe way to define database tables and run queries in TypeScript.
  • PostgreSQL is a stable, feature-rich relational database. Supabase provides a hosted PostgreSQL instance plus easy authentication.

- Supabase Auth
  • Manages user sign-up, login, and session handling.
  • Supports social logins (Google, GitHub) and email/password flows, fitting our security requirements.

- Google Gemini API Integration
  • Powers AI features such as personalized film recommendations, news summarization, and comment moderation.
  • We call Gemini API endpoints from our Express routes, then store or return the results as needed.

## 3. Infrastructure and Deployment

To ensure reliable deployments and easy scaling, we use containerization and automated pipelines.

- Docker & Docker Compose
  • Packages the frontend and backend into self-contained containers.
  • Makes local development consistent ("it works on my machine") and simplifies cloud deployment.

- Hosting Platforms: Railway or Render
  • Cloud services that can run our Docker containers with minimal setup.
  • Handle load balancing, automatic restarts, and basic monitoring out of the box.

- Version Control: GitHub
  • Stores our code securely, tracks changes, and allows collaboration.

- CI/CD: GitHub Actions
  • Automates testing, building Docker images, and deploying to our chosen hosting platform.
  • Ensures new code passes tests and gets deployed smoothly without manual steps.

## 4. Third-Party Integrations

We rely on specialized services to accelerate development and add powerful features.

- Supabase Auth
  • Outsources secure user management, password resets, and social auth flows.

- Google Gemini API
  • Brings advanced AI capabilities (recommendations, text analysis) without building our own machine-learning infrastructure.

- Testing Frameworks (in development)
  • Vitest for unit tests (front and back end).
  • Playwright or Cypress for end-to-end tests to simulate real user journeys (sign-up, post a review).

## 5. Security and Performance Considerations

Protecting user data and keeping the app fast are top priorities.

- Authentication & Authorization
  • Supabase Auth handles secure sessions, token storage, and role-based access control.

- Data Protection
  • Environment variables store API keys and database credentials, so they never appear in the code.
  • Server-only logic (API keys, moderation calls) never reaches the browser.

- Input Validation & Sanitization
  • Checks on both frontend and backend to prevent malicious content (XSS attacks) in reviews or comments.

- Type Safety
  • TypeScript across the stack reduces runtime errors and speeds up development.

- Performance Optimizations
  • Code splitting and lazy loading for React pages.
  • Skeleton loaders for slower network calls.
  • Small, focused Docker containers for faster startup times.

## 6. Conclusion and Overall Tech Stack Summary

FilmPulse AI combines a modern, component-driven frontend with a robust, type-safe backend to deliver a polished user experience. Our choices—React with Vite, Tailwind CSS, shadcn/ui, Node.js/Express, Drizzle ORM, PostgreSQL, and Docker—ensure that the app is:

- **Fast and Responsive:** Instant dev feedback with Vite, smooth animations with Framer Motion, and optimized production builds.
- **Secure and Reliable:** Supabase Auth, environment-based secrets, and validated inputs protect user data.
- **Scalable and Maintainable:** TypeScript, clear separation of concerns, and containerization make it easy to add features or spin up new environments.

Unique aspects that set us apart include the seamless Apple-style UI customization via shadcn/ui, the type-safe database layer with Drizzle ORM, and AI-powered features through the Google Gemini API. Together, these technologies form a solid foundation for the FilmPulse AI platform now and into the future.
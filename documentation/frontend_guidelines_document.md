# Frontend Guideline Document

This document lays out the frontend setup, design rules, and tools for the FilmPulse AI project. It’s written in everyday language so anyone can understand how the pieces fit together and why we chose them.

## 1. Frontend Architecture

**Frameworks and Libraries**
- **React 19 + TypeScript**: Our core UI library, giving us component-driven development with strong type safety.
- **Vite**: A fast build tool and development server, reducing reload times and speeding up compilation.
- **Tailwind CSS v4**: A utility-first approach to styling, letting us build custom designs without writing large custom CSS files.
- **shadcn/ui**: A set of prebuilt, accessible components based on Tailwind. We customize these to match our Apple-style design.
- **next-themes**: Manages light/dark mode toggles and persists user preferences.
- **Framer Motion**: Adds smooth animations and micro-interactions.

**Scalability and Maintainability**
- Splitting UI into small, reusable React components keeps code easy to read and extend.
- TypeScript ensures that changes in one part of the app surface errors early, reducing bugs as the codebase grows.
- Tailwind’s utility classes and shadcn/ui components enforce consistent styles across screens.

**Performance**
- Vite’s on-demand file serving and fast hot updates speed up development.
- Code splitting via dynamic imports and React.lazy helps load only what each page needs.
- Tailwind’s built-in tree-shaking removes unused CSS in production.

---

## 2. Design Principles

1. **Usability**: Every control, button, and form is designed to be obvious and easy to use. We prefer clear labels, simple layouts, and quick feedback.

2. **Accessibility**: All components meet WCAG AA standards. We use semantic HTML, ARIA roles, and clear focus outlines to ensure keyboard and screen-reader compatibility.

3. **Responsiveness**: The layout adapts to all device sizes. We use mobile-first breakpoints in Tailwind (sm, md, lg, xl) and fluid grids to guarantee a smooth experience on phones, tablets, and desktops.

4. **Apple-Style Aesthetic**: Inspired by the Apple Design System, we apply:
   - **Glassmorphism**: Soft, semi-transparent panels with subtle blur.
   - **Rounded Corners**: Corner radii of 8px or 12px for panels and buttons.
   - **Spacing**: Generous white space around elements to reduce clutter.

These principles are woven into each component. For example, cards have an 8px border radius, a frosted-glass background, and high-contrast text for readability.

---

## 3. Styling and Theming

**Approach**
- We use Tailwind CSS for utility classes (e.g., `p-4`, `bg-white/80`, `backdrop-blur`) rather than writing large CSS files.
- No additional CSS frameworks or preprocessors—just Tailwind’s plugin ecosystem.

**Theming**
- `next-themes` toggles between light and dark modes by swapping CSS variables at runtime.
- We define our colors in `tailwind.config.ts` under `theme.extend.colors` for consistent usage.

**Style and Look**
- Glassmorphism panels: semi-transparent backgrounds (`bg-white/40` or `bg-gray-900/40`) plus `backdrop-blur-md`.
- Flat, layered elements: subtle shadows (`shadow-lg`), overlapping cards for depth.

**Color Palette**
- **Primary**: #007AFF (iOS blue)
- **Secondary**: #FF9500 (iOS orange)
- **Accent**: #34C759 (iOS green)
- **Background Light**: #F2F2F7
- **Background Dark**: #1C1C1E
- **Surface Light**: #FFFFFF (with 80% opacity on glass panels)
- **Surface Dark**: #2C2C2E (with 60% opacity on dark glass)
- **Text Light**: #000000
- **Text Dark**: #FFFFFF

**Fonts**
- System font stack to match Apple’s look: 
  `font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;`
- Base font size: 16px, with a line-height of 1.5 for readability.

---

## 4. Component Structure

**Directory Layout**
```
/src
  /components
    /ui        ← shadcn/ui components (Button, Card, Input)
    /layout    ← shared layout components (Header, Footer, Sidebar)
    /common    ← smaller custom pieces (Avatar, Loader, Rating)
  /hooks       ← custom React hooks (useTheme, useUser)
  /context     ← Context providers for Auth, Theme, etc.
  /pages       ← React Router pages (Home, Film, Profile)
  /services    ← API clients and utility functions
```

**Reusability**
- Each component does one thing and can be used anywhere (e.g., `<Card>`, `<GlassPanel>`).
- We follow the “single responsibility” principle: if a component grows too big, we split it into smaller ones.
- Naming conventions: PascalCase for components (`FilmCard.tsx`), camelCase for hooks (`useAuth.ts`).

**Benefits**
- A clear folder structure helps developers find code and add new features quickly.
- Component-based architecture reduces duplication: updating one `<Button>` updates every button in the app.

---

## 5. State Management

**Local UI State**
- For simple, local state (form inputs, toggle states), we use React’s `useState` and `useReducer`.

**Global/App State**
- **Context API**: Manages authenticated user data, theme settings, and other cross-cutting concerns.
  - Example: `<AuthProvider>` exposes `user`, `login()`, `logout()` via `useAuth()`.

**Server State**
- **TanStack Query (React Query)**: Handles fetching, caching, and updating remote data (films, reviews, recommendations).
  - Benefits: Automatic caching, background refetching, and query invalidation.

This combination keeps our code simple while providing powerful data-loading capabilities and shared state where needed.

---

## 6. Routing and Navigation

**Library**
- **React Router v6** manages client-side routing.

**Structure**
```jsx
<BrowserRouter>
  <MainLayout>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/film/:id" element={<FilmPage />} />
      <Route
        path="/dashboard/*"
        element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </MainLayout>
</BrowserRouter>
```

**Navigation Patterns**
- A top or side navigation bar built with our `<NavLink>` component.
- Protected routes use an `AuthContext` to redirect unauthenticated users to the login page.

---

## 7. Performance Optimization

1. **Code Splitting**: Use `React.lazy` and `Suspense` to load big pages or components only when needed.
2. **Dynamic Imports**: Load utility libraries (e.g., charting) on demand.
3. **Image Optimization**: Serve appropriately sized images (using `<img srcSet>` or an external CDN).
4. **Tailwind Purge**: Remove unused CSS classes in production builds.
5. **Cache and Prefetch**: Preload next-page data with React Query’s `prefetchQuery` to speed up navigation.
6. **Memoization**: Use `React.memo`, `useMemo`, and `useCallback` to avoid unnecessary re-renders.

These strategies ensure our app feels snappy, even as we add more features.

---

## 8. Testing and Quality Assurance

**Unit Tests**
- **Vitest + React Testing Library**: Test individual components and hooks for correct rendering and behavior.

**Integration Tests**
- Simulate how multiple components work together (e.g., form input → API call → UI update).

**End-to-End Tests (E2E)**
- **Playwright** or **Cypress**: Automate key user journeys such as login, browsing films, and submitting reviews.

**Linting and Formatting**
- **ESLint** with `eslint-plugin-react` and `eslint-plugin-jsx-a11y` for code style and accessibility checks.
- **Prettier** for consistent code formatting.
- **Husky** + **lint-staged** to run tests and linters before each commit.

---

## 9. Conclusion and Overall Frontend Summary

FilmPulse AI’s frontend is a modern, well-organized React+TypeScript application built with Vite, Tailwind CSS, and shadcn/ui. Key highlights:
- **Scalable architecture** with small, reusable components and strong typing.
- **Polished, accessible design** following Apple’s glassmorphic, rounded-corner aesthetic.
- **Robust state and data management** using Context API and TanStack Query.
- **Fast, responsive user experience** through code-splitting, image optimization, and caching.
- **Comprehensive testing** to ensure reliability and prevent regressions.

By following these guidelines, developers can maintain a consistent look and feel, add features quickly, and keep the codebase healthy and performant as FilmPulse AI grows.

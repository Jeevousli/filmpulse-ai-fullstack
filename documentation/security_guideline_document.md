# Security Guidelines for FilmPulse AI

This document defines the security principles and best practices tailored for the FilmPulse AI platform. It covers every layer of the application—from user authentication to infrastructure—to ensure a secure, resilient, and maintainable system by design.

---

## 1. Authentication & Access Control

- **Supabase Auth Integration**  
  • Enforce strong password policies (minimum length, complexity).  
  • Store passwords using Argon2 or bcrypt with unique salts.  
  • Implement email verification and account lockout after repeated failed logins.  

- **Session Management**  
  • Issue secure, unpredictable session tokens.  
  • Set cookies with `HttpOnly`, `Secure`, and `SameSite=Strict` attributes.  
  • Configure idle (e.g., 15 min) and absolute timeouts (e.g., 24 h).  
  • Provide a logout endpoint to invalidate sessions.

- **Role-Based Access Control (RBAC)**  
  • Define roles: `admin`, `moderator`, `user`.  
  • Enforce server-side permission checks on every Express.js route.  
  • Validate JWT claims (`exp`, `aud`, `iss`) and reject tokens signed with `none`.

- **Multi-Factor Authentication (MFA)**  
  • Offer optional TOTP or SMS-based second factors for privileged roles.  
  • Store MFA secrets securely and require MFA upon critical actions (e.g., password change).

---

## 2. Input Handling & Injection Protection

- **Sanitize and Validate All Inputs**  
  • Use a validation library (e.g., `zod`, `Joi`) for API payloads.  
  • Whitelist expected fields, types, and value ranges.  
  • Reject or sanitize unexpected payloads before Drizzle ORM usage.

- **Prevent SQL Injection**  
  • Use Drizzle ORM’s parameterized queries exclusively.  
  • Never interpolate raw user input into SQL strings.

- **Prevent XSS & CSRF**  
  • Escape/encode dynamic content in React templates.  
  • Implement a strict Content Security Policy (CSP).  
  • Use anti-CSRF tokens on all state-changing endpoints.

- **Secure File Uploads** (if applicable)  
  • Validate file type, extension, and size on the server.  
  • Store uploads outside the webroot or in object storage with restricted permissions.  
  • Scan files for malware prior to processing.

---

## 3. Data Protection & Privacy

- **Encryption In Transit & At Rest**  
  • Enforce HTTPS/TLS 1.2+ for all frontend–backend and backend–database connections.  
  • Enable PostgreSQL’s data-at-rest encryption features (e.g., managed Supabase encryption at rest).

- **Secrets Management**  
  • Store API keys (Supabase, Google Gemini) in a secrets manager (e.g., HashiCorp Vault, AWS Secrets Manager).  
  • Avoid embedding secrets in code or Git. Use environment variables and CI/CD secrets stores.

- **Least Privilege for Database**  
  • Grant each database role only the necessary permissions (e.g., read/write on `reviews`, read-only on lookup tables).  
  • Rotate database credentials periodically.

- **PII Handling & Compliance**  
  • Collect only necessary user data.  
  • Mask or redact sensitive fields in logs.  
  • Implement data-subject requests (GDPR/CCPA) for deletion or export.

---

## 4. API & Service Security

- **Enforce HTTPS**  
  • Redirect all HTTP traffic to HTTPS.  
  • Use HSTS (`Strict-Transport-Security` header).

- **Rate Limiting & Throttling**  
  • Implement per-IP and per-user rate limits on login, review posting, recommendation endpoints.  
  • Return generic error messages when rate limits are exceeded.

- **CORS Configuration**  
  • Allow only trusted origins (your Vite frontend domain).  
  • Restrict allowed methods (`GET`, `POST`, `PUT`, `DELETE`) per endpoint.

- **Minimal Data Exposure**  
  • Respond with the least information necessary (e.g., avoid returning password hashes or internal IDs).  
  • Paginate large dataset responses to prevent excessive data leaks.

- **API Versioning**  
  • Prefix routes with `/v1/`, `/v2/` to manage breaking changes securely.

---

## 5. Web Application Security Hygiene

- **Security Headers**  
  • `Content-Security-Policy` to restrict resources and inline scripts.  
  • `X-Frame-Options: DENY` to prevent clickjacking.  
  • `X-Content-Type-Options: nosniff`.  
  • `Referrer-Policy: strict-origin-when-cross-origin`.

- **Cookie Security**  
  • Leverage `HttpOnly`, `Secure`, and `SameSite` attributes for all session and CSRF cookies.

- **Client-Side Storage**  
  • Avoid storing sensitive tokens in `localStorage`.  
  • Use in-memory storage or secure, short-lived cookies.

- **Subresource Integrity (SRI)**  
  • Apply SRI checks on any third-party CDN assets (scripts, styles).

---

## 6. Infrastructure & Configuration Management

- **Container Hardening**  
  • Build Docker images with minimal base images (e.g., `node:18-alpine`).  
  • Run processes as non-root users.  
  • Scan images with tools like Trivy or Clair.

- **Server & Network Hardening**  
  • Disable unused ports and services on deployment hosts.  
  • Enforce firewall rules (e.g., only expose 80/443).  
  • Keep host OS and Docker runtime patched.

- **Configuration Management**  
  • Use environment-based configuration files, encrypted at rest.  
  • Remove debug flags in production builds.

---

## 7. Dependency Management & CI/CD Security

- **Secure Dependencies**  
  • Vet all npm packages (React, Express, Drizzle).  
  • Enable automated dependency scanning (e.g., GitHub Dependabot).  
  • Maintain lockfiles (`package-lock.json`) for deterministic installs.

- **CI/CD Pipeline**  
  • Integrate static analysis (ESLint, TypeScript strict mode) and SAST tools.  
  • Run automated unit, integration, and E2E tests on each pull request.  
  • Scan Docker images and code for known vulnerabilities before deployment.

- **Deployment Controls**  
  • Use least-privilege service accounts for deployments to Railway/Render.  
  • Require pull request reviews and approvals for changes to critical configurations.

---

## 8. AI Service Security Considerations

- **Google Gemini Integration**  
  • Proxy all calls through your Express backend; never expose the API key to the browser.  
  • Validate and sanitize prompts and inputs before sending to the AI service.  
  • Rate-limit AI endpoints and monitor for anomalous usage.

- **Moderation & Privacy**  
  • Use AI moderation for user-generated reviews and comments.  
  • Log moderation decisions (without PII) for auditing.

---

## Conclusion

By following these guidelines, the FilmPulse AI team will build a secure, reliable, and maintainable platform. Security is an ongoing process—regularly review, test, and update controls to address emerging threats and maintain user trust.
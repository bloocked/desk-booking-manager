# Plan

What's left before the defense.

## 1. Test in the browser
Log in, book a desk, cancel a whole booking and a single day (from the schedule and from the profile).
Check that names show when logged in and "Booked" when logged out, and that the quote shows at the bottom.
Try to cancel someone else's booking with curl, it should return 403.
Check that holidays (e.g. 25 Dec) show in the schedule and that booking one with curl returns 400.

## 2. Rate limiting
Limit how often someone can book, so the API can't be spammed. Too many requests get 429.
Show it working with a curl loop.

## 3. Hardening
- HTTPS and security headers.
- Validation attributes on all request DTOs.
- Don't allow cancelling bookings that are already in the past (only the frontend blocks it now).
- Fix the OpenApi NU1903 warning.
- Add `.env.example` and make sure no secrets are in git.

## 4. Defense prep
- Go over status codes: 201 with Location, 204, 400, 401, 403, 404, 409, 429.
- Caching headers on the desks list.
- README with setup steps, an endpoint table and notes on REST principles.

## Maybe
- Stay logged in after a page refresh (Auth0 refresh tokens).

## Tutorials
| Topic | Link |
|---|---|
| Auth0 React | https://auth0.com/docs/quickstart/spa/react |
| HttpClient (typed clients) | https://learn.microsoft.com/en-us/aspnet/core/fundamentals/http-requests |
| In-memory cache | https://learn.microsoft.com/en-us/aspnet/core/performance/caching/memory |
| Nager.Date API | https://date.nager.at/Api |
| ASP.NET rate limiting | https://learn.microsoft.com/en-us/aspnet/core/performance/rate-limit |
| EF Core migrations | https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/ |

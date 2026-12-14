# Plan

Goal (grade 10): REST API + React client + external API, with HTTPS, login, roles, and rate limiting.
Access: anyone can browse, booking needs login, admin actions need the Admin role.

**Done:** SQLite, Auth0 login, tokens sent from the frontend, `[Authorize]` on write endpoints,
backend checks (overlap/maintenance `409`, past date `400`), frontend rework (week schedule, profile list).

## Left to do

### 1. Test in the browser
- [ ] Log in, book, cancel (whole / one day), see names, check the profile list

### 2. Link Auth0 user to DB user (fixes "anyone can act as user 1")
- [ ] Add `Auth0Id` (the token's `sub`) to `User` + migration
- [ ] `GET /api/Users/me`: find or create the user by `sub`
- [ ] Frontend: `useCurrentUser` calls `Users/me`; stop sending `userId` when booking
- [ ] Backend: take the user from the token, not the request body
- [ ] `DELETE`: return `403` if the booking isn't yours
- [ ] Remove `VITE_DEFAULT_USER_ID`

### 3. Admin role
- [ ] Auth0: enable RBAC + "Add Permissions in the Access Token", create `manage:desks` and an Admin role
- [ ] Policy in `Program.cs` + `[Authorize(Policy = "manage:desks")]` on admin endpoints
- [ ] Check: no token `401`, normal user `403`, admin `200`

### 4. Rate limiting
- [ ] `AddRateLimiter` + `UseRateLimiter`, stricter limit on booking, returns `429`
- [ ] Demo with a curl loop

### 5. External API
- [ ] Nager.Date: block bookings on Lithuanian public holidays, show them in the schedule

### 6. Hardening
- [ ] HSTS / HTTPS, security headers, `[Required]`/`[Range]` on DTOs
- [ ] Fix the OpenApi NU1903 warning
- [ ] `.env.example`, no secrets in git

### 7. Defense prep
- [ ] Status codes: `201` + `Location`, `204`, `400/401/403/404/409/429`
- [ ] `Cache-Control`/`ETag` on `GET /api/Desks`
- [ ] README (setup + endpoint table) and REST principles notes

## Tutorials

| Topic | Link |
|---|---|
| Auth0 React | https://auth0.com/docs/quickstart/spa/react |
| auth0-react examples | https://github.com/auth0/auth0-react/blob/main/EXAMPLES.md |
| Auth0 ASP.NET Web API | https://auth0.com/docs/quickstart/backend/aspnet-core-webapi |
| Auth0 RBAC | https://auth0.com/docs/manage-users/access-control/configure-core-rbac |
| ASP.NET `[Authorize]` | https://learn.microsoft.com/en-us/aspnet/core/security/authorization/simple |
| ASP.NET policies | https://learn.microsoft.com/en-us/aspnet/core/security/authorization/claims |
| ASP.NET rate limiting | https://learn.microsoft.com/en-us/aspnet/core/performance/rate-limit |
| EF Core migrations | https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/ |
| Nager.Date | https://date.nager.at/Api |

# Session context

Uni course "Inžinerinis projektas" (KSK, secure systems), aiming for grade 10. Branch `uni-ksk-fork`.
The user must explain REST principles and the security features at the defense. What's left is in `PLAN.md`.

## How the user wants to work
- Stay as close to official tutorials as possible, and link the tutorial when adding something.
- Explain *why* code is written a certain way. The user is learning JS/React and ASP.NET auth.
- Don't install anything globally. Local npm packages are fine.
- Don't commit unless asked. The user commits themselves.
- UI: plain, "human" style, not generic-AI. Use small radius (`rounded`), no outlines everywhere, solid fills, short plain text ("Book", "Booked", "Close").

## Stack
- `api/`: ASP.NET Core, EF Core + SQLite (`Database.db`, migrations in `api/Migrations`), Auth0 JWT (`AddAuth0ApiAuthentication`). Runs on http://localhost:5183.
- `frontend/`: React + Vite + Tailwind v4, react-router, `@auth0/auth0-react`, react-day-picker v10, IBM Plex Sans (`@fontsource`). Runs on http://localhost:5173.
- Auth0: SPA app + API with audience `https://saugiu-sistemu-projektas`.
- `frontend/.env` holds `VITE_API_URL`, `VITE_AUTH0_DOMAIN`, `VITE_AUTH0_CLIENT_ID`, `VITE_AUTH0_AUDIENCE` and `VITE_DEFAULT_USER_ID` (temporary, to be removed in step 2).
- Dev servers are started by the user. Verify with `npx vite build` and `dotnet build`.

## Access model
- GETs are public. Logged-out users can browse, but booked cells show "Booked" with no names.
- POST/DELETE `/api/Reservations` and `GET /api/Users/{id}` need `[Authorize]`.
- Admin actions (planned) will use Auth0 RBAC: "Add Permissions in the Access Token" + `RequireClaim("permissions", "manage:desks")` policy.

## Frontend layout (`frontend/src`)
- `pages/Home.jsx`: week schedule (Mon–Fri).
  - Prev/next week; past weeks are viewable read-only with an amber notice.
  - Clicking a free cell opens `ReservationModal`, or `loginWithRedirect` when logged out.
  - Clicking your own cell opens `CancelModal` (whole booking or one day).
- `pages/Profile.jsx`: user info + Upcoming/Past lists with Cancel. Bookings are derived from `GET Desks`.
- `components/Schedule/WeekSchedule.jsx`: grid, `DayCell`, legend. Past columns are hatched and their buttons disabled.
- `components/Reservation/`: `ReservationModal` (DayPicker range, disables past/booked/maintenance days) and `CancelModal`.
- `components/Common/`: `Button`, `Modal`. `components/Layout/Header.jsx`. `components/Auth0/` holds tutorial Login/Logout buttons.
- `hooks/`:
  - `useAuthFetch` (Bearer token via `getAccessTokenSilently`)
  - `useDesks`, `useCurrentUser` (currently `Users/${VITE_DEFAULT_USER_ID}`), `useUserNames`, `useReservationActions` (still sends `userId`)
- `utils/`: `api.js` (`apiFetch`), `date.js` (date strings `YYYY-MM-DD`, local-midnight parsing), `deskStatus.js`.

## Backend notes
- `ReservationsController.CreateReservation`:
  - `400` past date
  - `409` overlap with a reservation
  - `409` overlap with maintenance
- `DELETE ?cancelDate=` splits a multi-day booking.
- Middleware order: `UseAuthentication`/`UseAuthorization` come before `MapControllers`.

## Known gaps (next step = PLAN step 2)
- IDOR: `userId` comes from the request body / `VITE_DEFAULT_USER_ID`, and there is no ownership check on DELETE. The fix:
  - add `Auth0Id` (`sub`, mapped to `ClaimTypes.NameIdentifier`)
  - add `GET /api/Users/me`
  - take the user from the token
  - return `403` when the booking isn't the caller's
- The backend doesn't block cancelling past bookings.
- Logged-in flows haven't been tested in the browser yet.

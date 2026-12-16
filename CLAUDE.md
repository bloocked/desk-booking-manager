# Session context

Uni course "Inžinerinis projektas" (KSK, secure systems), aiming for grade 10. Branch `uni-ksk-fork`.
The user must explain REST principles and the security features at the defense. What's left is in `PLAN.md`.

## How the user wants to work
- This is half a learning project. The user is learning JS/React and ASP.NET auth.
  - Keep solutions simple and beginner-readable.
  - Pick a more complex solution only when it is clearly better, and then explain why in the chat.
- Stay close to official tutorials, and link the tutorial when adding something.
- Explain decisions concisely in the chat, not in code comments.
- Comments: only short ones where the code isn't obvious.
  - Don't leave comments about what was removed or changed.
  - Don't write long explanatory blocks.
- Don't install anything globally. Local npm packages are fine.
- Don't commit or stage unless asked. The user commits themselves.
- UI: plain, "human" style, not generic-AI.
  - Small radius (`rounded`), no outlines everywhere, solid fills.
  - Short plain text ("Book", "Booked", "Close").
- Use absolute paths in shell commands. The working directory moves between `api/` and `frontend/`.

## Stack
- `api/`: ASP.NET Core (.NET 11), EF Core + SQLite (`Database.db`), Auth0 JWT (`AddAuth0ApiAuthentication`).
  - Runs on http://localhost:5183, Swagger at `/swagger` (it has no Authorize button).
- `frontend/`: React + Vite + Tailwind v4, react-router, `@auth0/auth0-react`, react-day-picker, IBM Plex Sans.
  - Runs on http://localhost:5173.
- Auth0: SPA app + API with audience `https://saugiu-sistemu-projektas`.
  - Login is username/password only (Google connection turned off).
  - The consent screen on localhost is expected.
  - Tokens are kept in memory, so a page refresh logs the user out (see "Maybe" in the plan).
- `frontend/.env` holds `VITE_API_URL`, `VITE_AUTH0_DOMAIN`, `VITE_AUTH0_CLIENT_ID`, `VITE_AUTH0_AUDIENCE`.
- Dev servers are started by the user. Verify with `npx vite build` and `dotnet build`.
- Migrations:
  - Create with `dotnet ef migrations add Name` (dotnet-ef is already installed).
  - They are applied on startup by `MigrateAsync()`.
  - Tell the user the command, don't run it.

## Users and access
- Auth0 holds the login (email, password). The `Users` table holds the app profile.
  - The two are linked by `Users.Auth0Id` = the token's `sub`, read with `User.FindFirstValue(ClaimTypes.NameIdentifier)`.
- `PUT /api/Users/me` creates the profile on first login and updates the name after that.
  - The frontend (`useCurrentUser`) calls it on every load while logged in.
  - It uses PUT, not GET, because GET must not have side effects.
- `GET /api/Users/me` and `GET /api/Users/{id:int}` need login.
- Reservations take the user from the token, never from the body.
  - POST and DELETE need login.
  - DELETE returns 404 if the booking doesn't exist, then 403 if it isn't the caller's.
- GETs are public.
  - `GET /api/Desks` includes `userName` on reservations only when the request has a valid token.
  - Logged-out visitors see "Booked".
- No admin role (decided against it).

## Frontend layout (`frontend/src`)
- `pages/Home.jsx`: week schedule (Mon–Fri) with prev/next week.
  - Past weeks are read-only.
  - Clicking a free cell opens `ReservationModal`, or the login page when logged out.
  - Clicking your own cell opens `CancelModal`.
- `pages/Profile.jsx`: Auth0 profile + Upcoming/Past lists, built from `GET Desks`.
- `components/Schedule/WeekSchedule.jsx`: grid, `DayCell`, legend. Past days are `bg-gray-50` with disabled buttons.
- `components/Reservation/CancelModal.jsx`: shared by the schedule and the profile.
  - Multi-day bookings get a day dropdown with "Cancel this day", plus "Cancel all".
- `components/Layout/`:
  - `Header`
  - `Footer`: random quote fetched straight from https://dummyjson.com/quotes/random. This is the external API requirement. It allows CORS and needs no key, so there is no backend proxy.
- `hooks/`:
  - `useAuthFetch` (Bearer token)
  - `useDesks` (sends the token when logged in)
  - `useCurrentUser` (PUT `Users/me`)
  - `useReservationActions`
- `utils/`: `api.js` (`apiFetch`), `date.js` (`YYYY-MM-DD` strings, local-midnight parsing, `getDaysBetween`), `deskStatus.js`.

## Backend notes
- `ReservationsController.CreateReservation`:
  - `400` past date
  - `409` overlap with a reservation
  - `409` overlap with maintenance
  - `400` if the range contains a Lithuanian public holiday
- Holidays: `Services/HolidayService` (typed HttpClient to Nager.Date, `IMemoryCache` per year).
  - If the API is down it returns no holidays, so bookings still work.
  - `GET /api/Holidays?year=` is public. The frontend `useHolidays` loads this year and next.
- `DELETE ?cancelDate=` splits a multi-day booking.
- Middleware order: `UseAuthentication`/`UseAuthorization` come before `MapControllers`.
- The seeded users ("Demo User", "John Reservationer") have no `Auth0Id`, so nobody can cancel their bookings. That's useful for testing 403.

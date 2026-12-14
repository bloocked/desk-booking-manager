import { useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import Button from "../components/Common/Button";
import WeekSchedule, { ScheduleLegend } from "../components/Schedule/WeekSchedule";
import ReservationModal from "../components/Reservation/ReservationModal";
import CancelModal from "../components/Reservation/CancelModal";
import { useDesks } from "../hooks/useDesks";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useUserNames } from "../hooks/useUserNames";
import { useReservationActions } from "../hooks/useReservationActions";
import { addDays, formatDay, getToday, getWeekStart, isWeekend } from "../utils/date";

const WORKDAYS = 5;

const Home = () => {
    const { isAuthenticated, loginWithRedirect } = useAuth0();
    const { desks, loading: desksLoading, reload } = useDesks();
    const { user, loading: userLoading } = useCurrentUser();
    const { createReservation, cancelReservation } = useReservationActions();

    const today = getToday();
    const currentWeek = getWeekStart(today);
    // on weekends, start on next week - the current one is already over
    // (past weeks can still be browsed with the "previous week" button)
    const [weekStart, setWeekStart] = useState(isWeekend(today) ? addDays(currentWeek, 7) : currentWeek);
    const days = Array.from({ length: WORKDAYS }, (_, i) => addDays(weekStart, i));
    const isPastWeek = days[days.length - 1] < today;

    const [reserving, setReserving] = useState(null); // { desk, day }
    const [cancelling, setCancelling] = useState(null); // { desk, reservation, day }

    // names of people with reservations (only loaded when logged in)
    const otherUserIds = desks
        .flatMap((desk) => desk.reservations.map((r) => r.userId))
        .filter((id) => id !== user?.id);
    const names = useUserNames(otherUserIds);

    const handleFreeClick = (desk, day) => {
        // browsing is public, reserving requires login
        if (!isAuthenticated) {
            loginWithRedirect();
            return;
        }
        if (user) setReserving({ desk, day });
    };

    const handleReserve = async (deskId, fromDate, toDate) => {
        try {
            await createReservation(deskId, user.id, fromDate, toDate);
            setReserving(null);
            await reload();
        } catch (error) {
            // shows the backend's message, e.g. 409 "Desk is already reserved..."
            alert(`Could not book: ${error.message}`);
        }
    };

    const handleCancel = async (reservationId, cancelDate) => {
        try {
            await cancelReservation(reservationId, cancelDate);
            setCancelling(null);
            await reload();
        } catch (error) {
            alert(`Could not cancel: ${error.message}`);
        }
    };

    if (desksLoading || userLoading) return <p className="text-gray-500">Loading...</p>;

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold">Schedule</h1>
                    {!isAuthenticated && <p className="mt-1 text-sm text-gray-600">Log in to book a desk.</p>}
                </div>

                <div className="flex items-center gap-2">
                    <Button onClick={() => setWeekStart(addDays(weekStart, -7))} aria-label="Previous week">
                        ‹
                    </Button>
                    <span className="w-44 text-center font-medium">
                        {formatDay(days[0], { day: "numeric", month: "short" })} -{" "}
                        {formatDay(days[days.length - 1], { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                    <Button onClick={() => setWeekStart(addDays(weekStart, 7))} aria-label="Next week">
                        ›
                    </Button>
                    <Button onClick={() => setWeekStart(currentWeek)} disabled={weekStart === currentWeek}>
                        This week
                    </Button>
                </div>
            </div>

            {isPastWeek && (
                <p className="rounded bg-amber-100 px-3 py-2 text-sm text-amber-900">
                    This week has passed. Bookings can't be changed.
                </p>
            )}

            <WeekSchedule
                desks={desks}
                days={days}
                today={today}
                userId={user?.id ?? null}
                names={names}
                onFreeClick={handleFreeClick}
                onMineClick={(desk, reservation, day) => setCancelling({ desk, reservation, day })}
            />
            <ScheduleLegend />

            {reserving && (
                <ReservationModal
                    desk={reserving.desk}
                    initialDate={reserving.day}
                    onClose={() => setReserving(null)}
                    onConfirm={handleReserve}
                />
            )}
            {cancelling && (
                <CancelModal
                    deskNumber={cancelling.desk.number}
                    reservation={cancelling.reservation}
                    day={cancelling.day}
                    onClose={() => setCancelling(null)}
                    onCancel={handleCancel}
                />
            )}
        </div>
    );
};

export default Home;

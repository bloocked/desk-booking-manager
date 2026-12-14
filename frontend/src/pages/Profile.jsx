import { useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import LoginButton from "../components/Auth0/LoginButton";
import Button from "../components/Common/Button";
import CancelModal from "../components/Reservation/CancelModal";
import { useDesks } from "../hooks/useDesks";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useReservationActions } from "../hooks/useReservationActions";
import { formatPeriod, getToday, isWithin } from "../utils/date";

const Profile = () => {
    const { user: authUser, isAuthenticated, isLoading: authLoading } = useAuth0();
    const { desks, loading: desksLoading, reload } = useDesks();
    const { user, loading: userLoading } = useCurrentUser();
    const { cancelReservation } = useReservationActions();
    const [cancelling, setCancelling] = useState(null); // reservation (with desk)

    if (authLoading) return <p className="text-gray-500">Loading...</p>;

    if (!isAuthenticated) {
        return (
            <div className="mx-auto max-w-md space-y-4 py-12 text-center">
                <h1 className="text-2xl font-semibold">My reservations</h1>
                <p className="text-gray-600">Log in to see your bookings.</p>
                <div className="flex justify-center">
                    <LoginButton />
                </div>
            </div>
        );
    }

    if (desksLoading || userLoading) return <p className="text-gray-500">Loading...</p>;

    const today = getToday();

    // my reservations, taken from the desks data (same source as the schedule)
    const myReservations = desks
        .flatMap((desk) =>
            desk.reservations.filter((r) => r.userId === user?.id).map((r) => ({ ...r, desk }))
        )
        .sort((a, b) => a.startDate.localeCompare(b.startDate));

    const upcoming = myReservations.filter((r) => r.endDate >= today);
    const past = myReservations.filter((r) => r.endDate < today).reverse();

    const handleCancel = async (reservationId, cancelDate) => {
        try {
            await cancelReservation(reservationId, cancelDate);
            setCancelling(null);
            await reload();
        } catch (error) {
            alert(`Could not cancel: ${error.message}`);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                {authUser.picture && (
                    <img
                        src={authUser.picture}
                        alt={authUser.name}
                        referrerPolicy="no-referrer"
                        className="h-12 w-12 rounded-full object-cover"
                    />
                )}
                <div>
                    <h1 className="text-2xl font-semibold">{authUser.name}</h1>
                    <p className="text-gray-500">{authUser.email}</p>
                </div>
            </div>

            <ReservationList
                title="Upcoming"
                reservations={upcoming}
                today={today}
                onCancel={(reservation) => setCancelling(reservation)}
            />
            <ReservationList title="Past" reservations={past} today={today} />

            {cancelling && (
                <CancelModal
                    deskNumber={cancelling.desk.number}
                    reservation={cancelling}
                    onClose={() => setCancelling(null)}
                    onCancel={handleCancel}
                />
            )}
        </div>
    );
};

const ReservationList = ({ title, reservations, today, onCancel }) => (
    <section>
        <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-gray-500">{title}</h2>
        {reservations.length === 0 ? (
            <p className="text-gray-500">None.</p>
        ) : (
            <ul className="divide-y divide-gray-200 border-y border-gray-200">
                {reservations.map((reservation) => (
                    <li key={reservation.id} className="flex items-center justify-between gap-4 py-2">
                        <div>
                            <p className="font-medium">Desk {reservation.desk.number}</p>
                            <p className="text-sm text-gray-600">
                                {formatPeriod(reservation.startDate, reservation.endDate)}
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            {isWithin(reservation, today) && (
                                <span className="text-xs font-medium text-blue-700">
                                    Today
                                </span>
                            )}
                            {onCancel && (
                                <Button variant="dangerOutline" onClick={() => onCancel(reservation)}>
                                    Cancel
                                </Button>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        )}
    </section>
);

export default Profile;

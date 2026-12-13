import { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import NavButton from "../components/Button/NavButton";
import LoginButton from "../components/Auth0/LoginButton";
import LogoutButton from "../components/Auth0/LogoutButton";
import { apiFetch } from "../utils/api";

// TODO: remove once the API identifies the user from the Auth0 token
const USER_ID = import.meta.env.VITE_DEFAULT_USER_ID;

const Profile = () => {
    const { user, isAuthenticated, isLoading: authLoading } = useAuth0();
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (authLoading) {
            return;
        }

        if (!isAuthenticated) {
            setLoading(false);
            return;
        }

        apiFetch(`Reservations?userId=${USER_ID}`)
            .then((reservationsData) => setReservations(reservationsData))
            .catch((error) => alert(`Failed to load data: ${error.message}`))
            .finally(() => setLoading(false));
    }, [authLoading, isAuthenticated]);

    const activeReservations = reservations.filter((r) => r.status === "Active" || r.status === "Upcoming");
    const pastReservations = reservations.filter((r) => r.status === "Past");

    if (authLoading || loading) {
        return <h1>Loading...</h1>;
    }

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen m-15">
                <div className="flex items-center justify-between m-4 pb-4 border-b-2 border-gray-300">
                    <h1 className="text-4xl">Profile Page</h1>
                    <NavButton to="/" label="Back to Home" />
                </div>
                <div className="m-4 flex flex-col items-start gap-4">
                    <p className="text-gray-600">Log in to see your profile and reservations.</p>
                    <LoginButton />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen m-15">
            <div className="flex flex-col m-4 pb-4 border-b-2 border-gray-300">
                <div className="flex items-center justify-between pb-2">
                    <h1 className="text-4xl">Profile Page</h1>
                    <div className="flex gap-2">
                        <NavButton to="/" label="Back to Home" />
                        <LogoutButton />
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    {user.picture && (
                        <img
                            src={user.picture}
                            alt={user.name}
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 rounded-full object-cover border border-gray-300"
                        />
                    )}
                    <div>
                        <h2 className="text-2xl text-gray-600">{user.name}</h2>
                        <p className="text-gray-500">{user.email}</p>
                    </div>
                </div>
            </div>
            <div className="m-4 space-y-8">
                <ReservationsList reservations={activeReservations} title="Active Reservations" />
                <ReservationsList reservations={pastReservations} title="Past Reservations" />
            </div>
        </div>
    );
};

export default Profile;

const ReservationCard = ({ reservation }) => {
    return (
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-gray-700">
                <span className="font-semibold">Desk:</span> {reservation.deskId} |
                <span className="font-semibold ml-2">From:</span> {reservation.startDate}
                <span className="font-semibold ml-2">To:</span> {reservation.endDate}
            </p>
        </div>
    );
};

const ReservationsList = ({ reservations, title }) => {
    return (
        <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">{title}</h2>
            {reservations.length === 0 ? (
                <p className="text-gray-500">No {title.toLowerCase()}.</p>
            ) : (
                <div className="space-y-3">
                    {reservations.map((reservation) => (
                        <ReservationCard key={reservation.id} reservation={reservation} />
                    ))}
                </div>
            )}
        </div>
    );
};

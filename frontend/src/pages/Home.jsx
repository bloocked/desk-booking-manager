import { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { getFormattedDefaultDate } from "../utils/date";
import { apiFetch } from "../utils/api";
import DatePicker from "../components/Date/DatePicker";
import DeskContainer from "../components/Desk/DeskContainer";
import NavButton from "../components/Button/NavButton";

const API_URL = import.meta.env.VITE_API_URL;
const USER_ID = import.meta.env.VITE_DEFAULT_USER_ID;

const Home = () => {
    const [toDate, setToDate] = useState(getFormattedDefaultDate());
    const [fromDate, setFromDate] = useState(getFormattedDefaultDate());
    const [desks, setDesks] = useState([]);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const { isAuthenticated, isLoading: authLoading, getAccessTokenSilently } = useAuth0();

    const loadDesks = () => {
        return apiFetch(`Desks`)
            .then((desksData) => setDesks(desksData))
            .catch((error) => alert(`Failed to load desks: ${error.message}`));
    };

    // Users endpoint requires login, so send the access token
    const loadUser = async () => {
        const token = await getAccessTokenSilently();
        return apiFetch(`Users/${USER_ID}`, {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((userData) => setUser(userData))
            .catch((error) => alert(`Failed to load user: ${error.message}`));
    };

    useEffect(() => {
        // wait until Auth0 knows whether the user is logged in
        if (authLoading) return;

        // desks are public, the user is only loaded when logged in
        const requests = isAuthenticated ? [loadUser(), loadDesks()] : [loadDesks()];
        Promise.all(requests).finally(() => setLoading(false));
    }, [authLoading, isAuthenticated]);

    if (loading) return <h1>Loading...</h1>;

    return (
        <div className="min-h-screen m-15">
            <form
                id="date-range-form"
                className="flex flex-col m-4 pb-4 border-b-2 border-gray-300"
            >
                <div className="flex items-center justify-between pb-2">
                    <h2 className="text-4xl pb-4">Select reservation date range:</h2>
                    <NavButton to="/profile" label="Go to Profile" />
                </div>

                <DatePicker
                    id="from-date"
                    label="From:"
                    date={fromDate}
                    setDate={setFromDate}
                    minDate={getFormattedDefaultDate()}
                    maxDate={toDate}
                />
                <DatePicker
                    id="to-date"
                    label="To:"
                    date={toDate}
                    setDate={setToDate}
                    minDate={fromDate}
                />
            </form>

            <DeskContainer
                desks={desks}
                user={user}
                fromDate={fromDate}
                toDate={toDate}
                onReservationUpdate={loadDesks}
            />
        </div>
    );
};

export default Home;

import { useCallback, useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { apiFetch } from "../utils/api";
import { useAuthFetch } from "./useAuthFetch";

// All desks with their reservations and maintenances.
// The endpoint is public, but when logged in we send the token,
// so the API also includes who booked each desk (reservation.userName).
export const useDesks = () => {
    const { isAuthenticated, isLoading: authLoading } = useAuth0();
    const authFetch = useAuthFetch();
    const [desks, setDesks] = useState([]);
    const [loading, setLoading] = useState(true);

    const reload = useCallback(() => {
        const fetchDesks = isAuthenticated ? authFetch : apiFetch;
        return fetchDesks("Desks")
            .then(setDesks)
            .catch((error) => alert(`Failed to load desks: ${error.message}`))
            .finally(() => setLoading(false));
    }, [isAuthenticated, authFetch]);

    useEffect(() => {
        // wait until Auth0 knows whether the user is logged in
        if (authLoading) return;
        reload();
    }, [authLoading, reload]);

    return { desks, loading: authLoading || loading, reload };
};

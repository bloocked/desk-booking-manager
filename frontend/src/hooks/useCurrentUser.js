import { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { useAuthFetch } from "./useAuthFetch";

// TODO (step 3): replace with GET Users/me, where the API finds the user from the token's `sub`
const USER_ID = import.meta.env.VITE_DEFAULT_USER_ID;

// The logged-in user's record in OUR database (null when logged out)
export const useCurrentUser = () => {
    const { isAuthenticated, isLoading: authLoading } = useAuth0();
    const authFetch = useAuthFetch();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // wait until Auth0 knows whether the user is logged in
        if (authLoading) return;

        if (!isAuthenticated) {
            setUser(null);
            setLoading(false);
            return;
        }

        authFetch(`Users/${USER_ID}`)
            .then(setUser)
            .catch((error) => alert(`Failed to load user: ${error.message}`))
            .finally(() => setLoading(false));
    }, [authLoading, isAuthenticated, authFetch]);

    return { user, loading: authLoading || loading };
};

import { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { useAuthFetch } from "./useAuthFetch";

// The logged-in user's record in OUR database (null when logged out).
// PUT Users/me creates the record on first login and updates the name after that.
// The API knows who "me" is from the token, so we never send an id.
export const useCurrentUser = () => {
    // `user` here is the Auth0 profile (from the ID token), not our DB user
    const { isAuthenticated, isLoading: authLoading, user: auth0User } = useAuth0();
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

        // Google logins have given_name/family_name,
        // password sign-ups only have nickname (the part of the email before @)
        authFetch("Users/me", {
            method: "PUT",
            body: JSON.stringify({
                firstName: auth0User.given_name ?? auth0User.nickname ?? auth0User.name,
                lastName: auth0User.family_name ?? "",
            }),
        })
            .then(setUser)
            .catch((error) => alert(`Failed to load user: ${error.message}`))
            .finally(() => setLoading(false));
    }, [authLoading, isAuthenticated, auth0User, authFetch]);

    return { user, loading: authLoading || loading };
};

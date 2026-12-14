import { useCallback } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { apiFetch } from "../utils/api";

// apiFetch + Auth0 access token.
// Same pattern as "Call an API" in the auth0-react examples
// (https://github.com/auth0/auth0-react/blob/main/EXAMPLES.md#call-an-api),
// just in one place so every protected call doesn't repeat it.
export const useAuthFetch = () => {
    const { getAccessTokenSilently } = useAuth0();

    return useCallback(
        async (endpoint, options = {}) => {
            const token = await getAccessTokenSilently();

            return apiFetch(endpoint, {
                ...options,
                headers: { ...options.headers, Authorization: `Bearer ${token}` },
            });
        },
        [getAccessTokenSilently]
    );
};

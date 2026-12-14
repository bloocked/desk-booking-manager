import { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { useAuthFetch } from "./useAuthFetch";

// Names for the given user ids, as { [id]: "First Last" }.
// The Users endpoint requires login, so logged-out visitors get no names.
export const useUserNames = (userIds) => {
    const { isAuthenticated } = useAuth0();
    const authFetch = useAuthFetch();
    const [names, setNames] = useState({});

    // a stable string key, so the effect only re-runs when the set of ids changes
    const idsKey = [...new Set(userIds)].sort((a, b) => a - b).join(",");

    useEffect(() => {
        if (!isAuthenticated || !idsKey) return;

        const ids = idsKey.split(",").map(Number);
        Promise.all(
            ids.map((id) =>
                authFetch(`Users/${id}`)
                    .then((user) => [id, `${user.firstName} ${user.lastName}`])
                    .catch(() => [id, null])
            )
        ).then((entries) => setNames(Object.fromEntries(entries)));
    }, [isAuthenticated, idsKey, authFetch]);

    return isAuthenticated ? names : {};
};

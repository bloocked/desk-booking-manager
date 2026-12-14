import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "../utils/api";

// All desks with their reservations and maintenances (public endpoint, no token)
export const useDesks = () => {
    const [desks, setDesks] = useState([]);
    const [loading, setLoading] = useState(true);

    const reload = useCallback(
        () =>
            apiFetch("Desks")
                .then(setDesks)
                .catch((error) => alert(`Failed to load desks: ${error.message}`))
                .finally(() => setLoading(false)),
        []
    );

    useEffect(() => {
        reload();
    }, [reload]);

    return { desks, loading, reload };
};

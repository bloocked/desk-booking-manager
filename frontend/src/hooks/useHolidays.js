import { useEffect, useState } from "react";
import { apiFetch } from "../utils/api";

// Lithuanian public holidays for this year and the next ({ date, name }).
// If loading fails, the schedule just shows no holidays (the API still blocks booking them).
export const useHolidays = () => {
    const [holidays, setHolidays] = useState([]);

    useEffect(() => {
        const year = new Date().getFullYear();
        Promise.all([apiFetch(`Holidays?year=${year}`), apiFetch(`Holidays?year=${year + 1}`)])
            .then(([thisYear, nextYear]) => setHolidays([...thisYear, ...nextYear]))
            .catch(() => setHolidays([]));
    }, []);

    return holidays;
};

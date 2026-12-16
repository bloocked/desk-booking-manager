import { useAuthFetch } from "./useAuthFetch";

// Calls that modify data - both require login, so they send the access token
export const useReservationActions = () => {
    const authFetch = useAuthFetch();

    const createReservation = (deskId, startDate, endDate) =>
        authFetch("Reservations", {
            method: "POST",
            body: JSON.stringify({ deskId, startDate, endDate }),
        });

    // without cancelDate the whole reservation is cancelled, with it only that day
    const cancelReservation = (reservationId, cancelDate) =>
        authFetch(`Reservations/${reservationId}${cancelDate ? `?cancelDate=${cancelDate}` : ""}`, {
            method: "DELETE",
        });

    return { createReservation, cancelReservation };
};

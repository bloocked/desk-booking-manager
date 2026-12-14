import { isWithin } from "./date";

export const DAY_STATUS = {
    FREE: "free",
    MINE: "mine",
    TAKEN: "taken",
    MAINTENANCE: "maintenance",
};

// What is happening at a desk on one day.
// Maintenance wins over reservations; userId is null when logged out,
// so then every reservation counts as someone else's.
export const getDayStatus = (desk, day, userId) => {
    const maintenance = desk.maintenances.find((m) => isWithin(m, day));
    if (maintenance) return { type: DAY_STATUS.MAINTENANCE, maintenance };

    const reservation = desk.reservations.find((r) => isWithin(r, day));
    if (!reservation) return { type: DAY_STATUS.FREE };

    if (userId != null && reservation.userId === userId) {
        return { type: DAY_STATUS.MINE, reservation };
    }
    return { type: DAY_STATUS.TAKEN, reservation };
};

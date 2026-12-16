import { formatDay } from "../../utils/date";
import { DAY_STATUS, getDayStatus } from "../../utils/deskStatus";

// Desks (rows) x days (columns) for one week
const WeekSchedule = ({ desks, days, today, userId, holidays, onFreeClick, onMineClick }) => {
    if (desks.length === 0) return <p className="text-gray-500">No desks yet.</p>;

    return (
        <div className="overflow-x-auto rounded bg-white">
            <table className="w-full min-w-[640px] table-fixed border-collapse text-sm">
                <thead>
                    <tr className="border-b border-gray-300">
                        <th className="w-24 px-4 py-3 text-left font-medium text-gray-500">Desk</th>
                        {days.map((day) => (
                            <th
                                key={day}
                                className={`px-2 py-3 text-center font-medium ${
                                    day === today ? "text-blue-700" : day < today ? "text-gray-400" : "text-gray-500"
                                }`}
                            >
                                {formatDay(day)}
                                {day === today && <span className="block text-xs">Today</span>}
                                {day < today && <span className="block text-xs font-normal">Past</span>}
                                {holidays.some((h) => h.date === day) && (
                                    <span className="block text-xs font-normal text-amber-700">Holiday</span>
                                )}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {desks.map((desk) => (
                        <tr key={desk.id} className="border-b border-gray-100 last:border-b-0">
                            <th className="px-4 py-2 text-left font-semibold">{desk.number}</th>
                            {days.map((day) => (
                                <td key={day} className={`p-1 ${day < today ? PAST_BACKGROUND : ""}`}>
                                    <DayCell
                                        status={getDayStatus(desk, day, userId, holidays)}
                                        isPast={day < today}
                                        onFreeClick={() => onFreeClick(desk, day)}
                                        onMineClick={(reservation) => onMineClick(desk, reservation, day)}
                                    />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const cellBase = "flex h-12 w-full items-center justify-center rounded px-1 text-xs";

const PAST_BACKGROUND = "bg-gray-50";

const DayCell = ({ status, isPast, onFreeClick, onMineClick }) => {
    // past days stay visible (to see old reservations), but their buttons are disabled
    const pastClass = isPast ? "opacity-60 saturate-50" : "";
    const disabledClass = "disabled:cursor-not-allowed";

    switch (status.type) {
        case DAY_STATUS.HOLIDAY:
            return (
                <div className={`${cellBase} ${pastClass} bg-amber-100 text-amber-800`} title={status.holiday.name}>
                    <span className="truncate">{status.holiday.name}</span>
                </div>
            );

        case DAY_STATUS.MAINTENANCE:
            return (
                <div
                    className={`${cellBase} ${pastClass} bg-red-100 text-red-800`}
                    title={status.maintenance.description || "Under maintenance"}
                >
                    Maintenance
                </div>
            );

        case DAY_STATUS.MINE:
            return (
                <button
                    type="button"
                    disabled={isPast}
                    onClick={() => onMineClick(status.reservation)}
                    className={`${cellBase} ${pastClass} ${disabledClass} bg-blue-600 font-medium text-white enabled:hover:bg-blue-700`}
                    title={isPast ? "Past booking" : "Click to cancel"}
                >
                    You
                </button>
            );

        case DAY_STATUS.TAKEN: {
            // the API only sends userName to logged-in users
            const name = status.reservation.userName;
            return (
                <div className={`${cellBase} ${pastClass} bg-gray-200 text-gray-600`} title={name ?? "Booked"}>
                    <span className="truncate">{name ?? "Booked"}</span>
                </div>
            );
        }

        default:
            return (
                <button
                    type="button"
                    disabled={isPast}
                    onClick={onFreeClick}
                    className={`${cellBase} ${disabledClass} group text-green-800 enabled:hover:bg-green-100 disabled:text-gray-400`}
                    title={isPast ? "Past day" : "Click to book"}
                >
                    {isPast ? "–" : <span className="opacity-0 group-hover:opacity-100">Book</span>}
                </button>
            );
    }
};

export const ScheduleLegend = () => (
    <div className="flex flex-wrap gap-4 text-xs text-gray-600">
        <LegendItem className="bg-white ring-1 ring-gray-300" label="Free" />
        <LegendItem className="bg-blue-600" label="Yours" />
        <LegendItem className="bg-gray-200" label="Booked" />
        <LegendItem className="bg-red-100" label="Maintenance" />
        <LegendItem className="bg-amber-100" label="Holiday" />
        <LegendItem className={`${PAST_BACKGROUND} ring-1 ring-gray-300`} label="Past" />
    </div>
);

const LegendItem = ({ className, label }) => (
    <span className="flex items-center gap-1.5">
        <span className={`inline-block h-3 w-3 rounded-sm ${className}`} />
        {label}
    </span>
);

export default WeekSchedule;

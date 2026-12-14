import { useState } from "react";
import { getFormattedDefaultDate } from "../../utils/date";

// two date ranges overlap if each one starts before the other ends
// (dates are "YYYY-MM-DD" strings, so string comparison works)
const overlaps = (period, fromDate, toDate) =>
    period.startDate <= toDate && period.endDate >= fromDate;

const ReservationModal = ({ desk, initialFromDate, initialToDate, onClose, onConfirm }) => {
    const [fromDate, setFromDate] = useState(initialFromDate);
    const [toDate, setToDate] = useState(initialToDate);

    // early feedback only - the backend does the same checks and returns 409
    let error = null;
    if (desk.reservations.some((r) => overlaps(r, fromDate, toDate))) {
        error = "Desk is already reserved for some of these dates";
    } else if (desk.maintenances.some((m) => overlaps(m, fromDate, toDate))) {
        error = "Desk is under maintenance for some of these dates";
    }

    const handleSubmit = (event) => {
        event.preventDefault();

        onConfirm(desk.id, fromDate, toDate);
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center" onClick={onClose}>
            <div
                className="bg-white rounded-lg p-6 shadow-xl max-w-md w-full mx-4 border-2"
                onClick={(e) => e.stopPropagation()}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <h2 className="text-xl font-bold">Reserve Desk {desk.number}</h2>
                    <div>
                        <label className="flex mb-1 ml-1">From:</label>
                        <input
                            type="date"
                            required
                            min={getFormattedDefaultDate()}
                            max={toDate}
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                            className="w-full border rounded p-2"
                        />
                    </div>
                    <div>
                        <label className="flex mb-1 ml-1">To:</label>
                        <input
                            type="date"
                            required
                            min={fromDate}
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                            className="w-full border rounded p-2"
                        />
                    </div>
                    {error && <p className="text-red-600">{error}</p>}
                    <div className="flex gap-2 justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border rounded hover:bg-gray-100"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={Boolean(error)}
                            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Confirm
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ReservationModal;

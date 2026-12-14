import { useState } from "react";
import Modal from "../Common/Modal";
import Button from "../Common/Button";
import { formatDay, formatPeriod, getDaysBetween, getToday } from "../../utils/date";

// Cancel a whole reservation, or one day of it.
// Used by both the schedule (where `day` is the clicked cell) and the profile (no `day`).
const CancelModal = ({ deskNumber, reservation, day, onClose, onCancel }) => {
    const [submitting, setSubmitting] = useState(false);
    const isSingleDay = reservation.startDate === reservation.endDate;

    // days that can still be cancelled (past days can't)
    const today = getToday();
    const days = getDaysBetween(reservation.startDate, reservation.endDate).filter((d) => d >= today);
    const [selectedDay, setSelectedDay] = useState(day ?? days[0]);

    const cancel = async (cancelDate) => {
        setSubmitting(true);
        await onCancel(reservation.id, cancelDate);
        setSubmitting(false);
    };

    return (
        <Modal title={`Desk ${deskNumber}`} onClose={onClose}>
            <p className="mb-4 text-gray-700">
                Booked for <strong>{formatPeriod(reservation.startDate, reservation.endDate)}</strong>.
            </p>

            {!isSingleDay && (
                <div className="mb-6 flex items-center gap-2">
                    <select
                        value={selectedDay}
                        onChange={(e) => setSelectedDay(e.target.value)}
                        className="rounded bg-gray-100 px-2 py-1.5 text-sm"
                    >
                        {days.map((d) => (
                            <option key={d} value={d}>
                                {formatDay(d)}
                            </option>
                        ))}
                    </select>
                    <Button variant="dangerOutline" disabled={submitting} onClick={() => cancel(selectedDay)}>
                        Cancel this day
                    </Button>
                </div>
            )}

            <div className="flex justify-end gap-2">
                <Button onClick={onClose}>Close</Button>
                <Button variant="danger" disabled={submitting} onClick={() => cancel()}>
                    {isSingleDay ? "Cancel booking" : "Cancel all"}
                </Button>
            </div>
        </Modal>
    );
};

export default CancelModal;

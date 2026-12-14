import { useState } from "react";
import Modal from "../Common/Modal";
import Button from "../Common/Button";
import { formatDay, formatPeriod } from "../../utils/date";

// Cancel a whole reservation, or (when a day is given) just that one day
const CancelModal = ({ deskNumber, reservation, day, onClose, onCancel }) => {
    const [submitting, setSubmitting] = useState(false);
    const isSingleDay = reservation.startDate === reservation.endDate;
    const canCancelOneDay = day && !isSingleDay;

    const cancel = async (cancelDate) => {
        setSubmitting(true);
        await onCancel(reservation.id, cancelDate);
        setSubmitting(false);
    };

    return (
        <Modal title={`Desk ${deskNumber}`} onClose={onClose}>
            <p className="mb-6 text-gray-700">
                Booked for <strong>{formatPeriod(reservation.startDate, reservation.endDate)}</strong>.
            </p>
            <div className="flex flex-wrap justify-end gap-2">
                <Button onClick={onClose}>Close</Button>
                {canCancelOneDay && (
                    <Button variant="dangerOutline" disabled={submitting} onClick={() => cancel(day)}>
                        Cancel {formatDay(day)}
                    </Button>
                )}
                <Button variant="danger" disabled={submitting} onClick={() => cancel()}>
                    {isSingleDay ? "Cancel booking" : "Cancel all"}
                </Button>
            </div>
        </Modal>
    );
};

export default CancelModal;

import { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import Modal from "../Common/Modal";
import Button from "../Common/Button";
import { formatPeriod, parseDate, toDateString, toDayPickerRange } from "../../utils/date";

// Pick a date range for one desk.
// Past, reserved, maintenance and holiday days are disabled - the backend checks the same rules (400/409).
const ReservationModal = ({ desk, initialDate, holidays, onClose, onConfirm }) => {
    const [range, setRange] = useState({ from: parseDate(initialDate), to: parseDate(initialDate) });
    const [submitting, setSubmitting] = useState(false);

    const reservedDays = desk.reservations.map(toDayPickerRange);
    const maintenanceDays = desk.maintenances.map(toDayPickerRange);
    const holidayDays = holidays.map((h) => parseDate(h.date));

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // a single clicked day means a one-day reservation
    const fromDate = range?.from ? toDateString(range.from) : null;
    const toDate = range?.from ? toDateString(range.to ?? range.from) : null;

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSubmitting(true);
        await onConfirm(desk.id, fromDate, toDate);
        setSubmitting(false);
    };

    return (
        <Modal title={`Book desk ${desk.number}`} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex justify-center">
                    <DayPicker
                        mode="range"
                        selected={range}
                        onSelect={setRange}
                        defaultMonth={parseDate(initialDate)}
                        weekStartsOn={1}
                        disabled={[{ before: today }, ...reservedDays, ...maintenanceDays, ...holidayDays]}
                        // a selected range can't span across a disabled day
                        excludeDisabled
                        modifiers={{ reserved: reservedDays, maintenance: maintenanceDays, holiday: holidayDays }}
                        modifiersClassNames={{
                            reserved: "bg-gray-100 text-gray-500 line-through",
                            maintenance: "bg-red-50 text-red-700 line-through",
                            holiday: "bg-amber-50 text-amber-700 line-through",
                        }}
                        style={{
                            "--rdp-accent-color": "#1d4ed8",
                            "--rdp-accent-background-color": "#dbeafe",
                        }}
                    />
                </div>

                <p className="text-center text-sm text-gray-600">
                    {fromDate ? formatPeriod(fromDate, toDate) : "Pick a day or range"}
                </p>

                <div className="flex justify-end gap-2">
                    <Button onClick={onClose}>Close</Button>
                    <Button type="submit" variant="primary" disabled={!fromDate || submitting}>
                        {submitting ? "Booking..." : "Book"}
                    </Button>
                </div>
            </form>
        </Modal>
    );
};

export default ReservationModal;

// The API sends and receives dates as "YYYY-MM-DD" strings.
// These helpers convert between those strings and JS Date objects in LOCAL time.
// (new Date("YYYY-MM-DD") would be parsed as UTC midnight, which can shift the day.)

export const toDateString = (date) => {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
};

export const parseDate = (dateString) => {
    const [year, month, day] = dateString.split("-").map(Number);
    return new Date(year, month - 1, day);
};

export const getToday = () => toDateString(new Date());

export const addDays = (dateString, days) => {
    const date = parseDate(dateString);
    date.setDate(date.getDate() + days);
    return toDateString(date);
};

// Monday of the week that contains the given date
export const getWeekStart = (dateString) => {
    const date = parseDate(dateString);
    const daysSinceMonday = (date.getDay() + 6) % 7; // getDay(): Sunday = 0
    return addDays(dateString, -daysSinceMonday);
};

export const isWeekend = (dateString) => {
    const day = parseDate(dateString).getDay();
    return day === 0 || day === 6;
};

// is the date inside a { startDate, endDate } period (reservation or maintenance)?
// "YYYY-MM-DD" strings sort like dates, so string comparison works
export const isWithin = (period, dateString) =>
    period.startDate <= dateString && period.endDate >= dateString;

// a { startDate, endDate } period as a react-day-picker range
export const toDayPickerRange = (period) => ({
    from: parseDate(period.startDate),
    to: parseDate(period.endDate),
});

export const formatDay = (dateString, options = { weekday: "short", day: "numeric", month: "short" }) =>
    parseDate(dateString).toLocaleDateString("en-GB", options);

export const formatPeriod = (startDate, endDate) =>
    startDate === endDate ? formatDay(startDate) : `${formatDay(startDate)} – ${formatDay(endDate)}`;

// every day from startDate to endDate (both included), e.g. for a reservation
export const getDaysBetween = (startDate, endDate) => {
    const days = [];
    for (let day = startDate; day <= endDate; day = addDays(day, 1)) {
        days.push(day);
    }
    return days;
};

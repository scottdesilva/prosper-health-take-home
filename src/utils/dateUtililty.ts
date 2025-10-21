import { compareAsc, format } from "date-fns";

export const DEFAULT_DATE_FORMAT = 'yyyy-MM-dd';
export const DAY_IN_MS = 24 * 60 * 60 * 1000;

/**
 * Returns a map where key is a unique date and values are specific (sorted) times on that day 
 *  */
export const mapSlotTimesByDate = (dates: Date[]) => {
    const map = new Map<string, Date[]>();
    dates.forEach((date) => {
        const datepart = format(date, DEFAULT_DATE_FORMAT);
        const existingTimes = map.get(datepart) ?? [];
        map.set(datepart, [...existingTimes, date])
    })
    map.forEach((times) => times.sort(compareAsc));
    return map
}

/**
 * Returns a matrix of all combinations between two arrays of dates
 */
export const getCombinationsOfDates = (firstDates: Date[], secondDates: Date[]) => {
    const combination: [Date, Date][] = [];
    for (const date1 of firstDates) {
        for (const date2 of secondDates) {
            combination.push([date1, date2])
        }
    }
    return combination;
}

/**
 * Sort array of Date tuples by first date, then second
 */
export const sortDatePairs = (a: [Date, Date], b: [Date, Date]): number =>
    compareAsc(a[0], b[0]) || compareAsc(a[1], b[1]);

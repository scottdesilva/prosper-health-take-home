import { addMinutes, isAfter, isEqual, startOfWeek, format } from "date-fns";
import { mapSlotTimesByDate, DEFAULT_DATE_FORMAT } from "./dateUtililty";

/**
 * Returns a minimal list of appointment slots by combining times that fall within the specified duration window
 */
export function consolidateAppointmentSlots(slots: Date[], durationInMinutes: number): Date[] {
    const consolidatedDates: Date[] = [];
    const slotsByDate = mapSlotTimesByDate(slots);

    for (const [, times] of slotsByDate) {

        // no need to consolidate if only 1 slot
        if (times.length === 1) {
            consolidatedDates.push(...times);
            continue;
        }

        let start = times[0];   // start of first duration window
        let end = addMinutes(start, durationInMinutes); // end of first duration window

        for (let i = 1; i < times.length; i++) {
            const current = times[i];

            // if slot starts after or exactly when the duration window ends, 
            // then consolidation for the current window is finished
            if (isAfter(current, end) || isEqual(current, end)) {
                consolidatedDates.push(start);

                // start a new consolidation window
                start = current;
                end = addMinutes(start, durationInMinutes);
            }

            // if last slot, end consolidation for current window
            if (i === times.length - 1) {
                consolidatedDates.push(start);
            }
        }
    }
    return consolidatedDates;
}

/**
 * Returns a frequency map of appointment counts by day or by week.
 *  */
export const mapAppointmentDateFrequency = (dates: Date[], type: 'DAILY' | 'WEEKLY' = 'DAILY') => {
    const map = new Map<string, number>();
    let key;

    for (const date of dates) {
        if (type === 'DAILY') key = format(date, DEFAULT_DATE_FORMAT);
        else if (type === 'WEEKLY') key = format(startOfWeek(date), DEFAULT_DATE_FORMAT);
        else throw new Error('This type of count is not supported')

        const count = map.get(key) ?? 0;
        map.set(key, count + 1);
    }
    return map;
}
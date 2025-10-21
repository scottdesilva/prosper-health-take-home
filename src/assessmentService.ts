import { differenceInCalendarDays } from "date-fns";
import { mapSlotTimesByDate, getCombinationsOfDates } from "./utils/dateUtililty";

const MAX_DAYS_BETWEEN_PSYCH_SESSIONS = 7;


export function filterAvailabilityForAssessments(availableSlots: Date[]) {
    const output: [Date, Date][] = [];

    const availabilityMap = mapSlotTimesByDate(availableSlots);
    const uniqueDates = Array.from(availabilityMap.keys());

    if (uniqueDates.length < 2) return []; // If there are not 2 separate days available, then we cannot schedule the assessments

    uniqueDates.sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

    // Traverse through pairs of dates to find available slots
    for (let i = 0; i < uniqueDates.length - 1; i++) {
        for (let j = i + 1; j < uniqueDates.length; j++) {
            const firstDateString = uniqueDates[i];
            const secondDateString = uniqueDates[j];
            const firstDate = new Date(firstDateString);
            const secondDate = new Date(secondDateString);

            // Second session must be within specific day range
            const dayDiff = differenceInCalendarDays(secondDate, firstDate);
            if (dayDiff <= MAX_DAYS_BETWEEN_PSYCH_SESSIONS) {
                // Get available slots for both days and create a 2D matrix of all options
                const firstDateSlots = availabilityMap.get(firstDateString) ?? [];
                const secondDateSlots = availabilityMap.get(secondDateString) ?? [];
                const validPairs = getCombinationsOfDates(firstDateSlots, secondDateSlots);
                output.push(...validPairs);
            }
            else {
                // If not within day range, end inner loop because subsequent dates will only be further away
                break;
            }
        }
    }
    return output;
}

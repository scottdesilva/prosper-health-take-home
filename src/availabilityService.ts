import { format, startOfWeek } from "date-fns";
import { AppointmentType, AppointmentTypes } from "./starter-code/appointment";
import { Clinician } from "./starter-code/clinician";
import { DEFAULT_DATE_FORMAT, sortDatePairs } from "./utils/dateUtililty";
import { filterAvailabilityForAssessments } from "./psychologistService";
import { consolidateAppointmentSlots, mapAppointmentDateFrequency } from "./utils/appointmentUtility";

interface AvailabilityFilterProps {
    slots: Date[];
    clinician: Pick<Clinician, 'appointments' | 'maxDailyAppointments' | 'maxWeeklyAppointments'>;
    appointmentType: AppointmentType;
    consolidate: boolean;
}

const THERAPY_INTAKE_DURATION_MINS = 60;
const PSYCH_ASSESSMENT_DURATION_MINS = 90;


export function filterAvailability({ slots, clinician, appointmentType, consolidate }: AvailabilityFilterProps): Date[] | [Date, Date][] {
    const { appointments, maxDailyAppointments, maxWeeklyAppointments } = clinician;
    // get upcoming scheduled appointment dates that would affect capacity
    const appointmentDates = appointments.filter(({ status }) => status === 'UPCOMING').map(({ scheduledFor }) => scheduledFor);

    if (appointmentType === AppointmentTypes[2]) { // Therapy Intake
        const availableSlots = consolidate ? consolidateAppointmentSlots(slots, THERAPY_INTAKE_DURATION_MINS) : slots;
        return filterAvailabilityByCapacity({
            availability: availableSlots,
            appointmentDates,
            maxDailyAppointments,
            maxWeeklyAppointments
        }) as Date[];
    }

    if (appointmentType === AppointmentTypes[0]) { // Psych Assessments
        const availableSlots = consolidate ? consolidateAppointmentSlots(slots, PSYCH_ASSESSMENT_DURATION_MINS) : slots;
        const availability = filterAvailabilityForAssessments(availableSlots);
        availability.sort(sortDatePairs);
        return filterAvailabilityByCapacity({
            availability,
            appointmentDates,
            maxDailyAppointments,
            maxWeeklyAppointments
        }) as [Date, Date][];
    }

    throw new Error(`Could not find any available slots for an appointment with type, ${appointmentType} `)
}

interface CapacityFilterProps {
    availability: (Date | [Date, Date])[];
    appointmentDates: Date[];
    maxDailyAppointments?: number;
    maxWeeklyAppointments?: number;
}

export function filterAvailabilityByCapacity({
    availability,
    appointmentDates,
    maxDailyAppointments,
    maxWeeklyAppointments,
}: CapacityFilterProps): (Date | [Date, Date])[] {
    let dailyCountMap: Map<string, number>; // 'yyyy-MM-dd' => # of appointments on this day
    let weeklyCountMap: Map<string, number>; // 'yyyy-MM-dd' => # of appointments for the week starting with this date

    // build maps for daily and weekly counts
    if (maxDailyAppointments) dailyCountMap = mapAppointmentDateFrequency(appointmentDates, 'DAILY');
    if (maxWeeklyAppointments) weeklyCountMap = mapAppointmentDateFrequency(appointmentDates, 'WEEKLY');
    if (!maxDailyAppointments && !maxWeeklyAppointments) return availability;

    // filter out slots that would exceed the capacities
    return availability.filter((slot) => {
        const dates = Array.isArray(slot) ? slot : [slot];

        // keep track of updates to weekly counts as we check within tuples
        const additionalWeeklyCountMap = new Map<string, number>();

        // check if all dates are within daily and weekly capacity limits
        const isWithinCapacity = dates.every((date) => {
            const dateString = format(date, DEFAULT_DATE_FORMAT);
            const weekString = format(startOfWeek(date), DEFAULT_DATE_FORMAT);

            const exceedsDaily = maxDailyAppointments ? (dailyCountMap.get(dateString) ?? 0) >= maxDailyAppointments : false;

            const effectiveWeeklyCount = (weeklyCountMap.get(weekString) ?? 0) + (additionalWeeklyCountMap.get(weekString) ?? 0);
            const exceedsWeekly = maxWeeklyAppointments ? effectiveWeeklyCount >= maxWeeklyAppointments : false;

            // update additional weekly counts so subsequent dates in the same tuple reflect the updated total
            // this ensures we don't exceed weekly capacity when both dates fall in the same week
            if (!exceedsWeekly && maxWeeklyAppointments) additionalWeeklyCountMap.set(weekString, (additionalWeeklyCountMap.get(weekString) ?? 0) + 1);

            return !(exceedsDaily || exceedsWeekly);
        });

        return isWithinCapacity;
    });
}

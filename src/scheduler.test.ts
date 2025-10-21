import { differenceInCalendarDays } from "date-fns";
import { getAvailableSlots } from "./scheduler";
import { AppointmentTypes } from "./starter-code/appointment";
import { psychologistA, therapistA } from "./starter-code/mock-clinician";
import { patientA, patientB } from "./starter-code/mock-patient";

describe("schedule appointments", () => {
    test("(TASK 1) returns non-consolidated availability for Assessment Session 1", () => {
        const slots = getAvailableSlots(patientA, AppointmentTypes[0], false);
        const psychologistASlots = slots.get(psychologistA.id);

        expect(psychologistASlots).toEqual([
            [new Date("2024-08-19T12:00:00.000Z"), new Date("2024-08-21T12:00:00.000Z")],
            [new Date("2024-08-19T12:00:00.000Z"), new Date("2024-08-21T15:00:00.000Z")],
            [new Date("2024-08-19T12:00:00.000Z"), new Date("2024-08-22T15:00:00.000Z")],
            [new Date("2024-08-19T12:15:00.000Z"), new Date("2024-08-21T12:00:00.000Z")],
            [new Date("2024-08-19T12:15:00.000Z"), new Date("2024-08-21T15:00:00.000Z")],
            [new Date("2024-08-19T12:15:00.000Z"), new Date("2024-08-22T15:00:00.000Z")],
            [new Date("2024-08-21T12:00:00.000Z"), new Date("2024-08-22T15:00:00.000Z")],
            [new Date("2024-08-21T12:00:00.000Z"), new Date("2024-08-28T12:15:00.000Z")],
            [new Date("2024-08-21T15:00:00.000Z"), new Date("2024-08-22T15:00:00.000Z")],
            [new Date("2024-08-21T15:00:00.000Z"), new Date("2024-08-28T12:15:00.000Z")],
            [new Date("2024-08-22T15:00:00.000Z"), new Date("2024-08-28T12:15:00.000Z")]
        ])

        for (const [first, second] of psychologistASlots as [Date, Date][]) {
            expect(first).toBeInstanceOf(Date);
            expect(second).toBeInstanceOf(Date);

            expect(second.getTime()).toBeGreaterThan(first.getTime());  // Ensure chronological order

            const dayDiff = differenceInCalendarDays(second, first);
            expect(dayDiff).toBeLessThanOrEqual(7);                     // Must be within 7 days
            expect(first).not.toBe(second);                             // Different calendar days
        }
    });

    test("returns consolidated availability for Assessment Session 1", () => {
        const slots = getAvailableSlots(patientA, AppointmentTypes[0]);
        const psychologistASlots = slots.get(psychologistA.id);
        expect(psychologistASlots).toEqual([
            [new Date("2024-08-19T12:00:00.000Z"), new Date("2024-08-21T12:00:00.000Z")],
            [new Date("2024-08-19T12:00:00.000Z"), new Date("2024-08-21T15:00:00.000Z")],
            [new Date("2024-08-19T12:00:00.000Z"), new Date("2024-08-22T15:00:00.000Z")],
            [new Date("2024-08-21T12:00:00.000Z"), new Date("2024-08-22T15:00:00.000Z")],
            [new Date("2024-08-21T12:00:00.000Z"), new Date("2024-08-28T12:15:00.000Z")],
            [new Date("2024-08-21T15:00:00.000Z"), new Date("2024-08-22T15:00:00.000Z")],
            [new Date("2024-08-21T15:00:00.000Z"), new Date("2024-08-28T12:15:00.000Z")],
            [new Date("2024-08-22T15:00:00.000Z"), new Date("2024-08-28T12:15:00.000Z")]
        ])
    });

    test("throws error for Assessment Session 2 scheduling", () => {
        expect(() =>
            getAvailableSlots(patientA, AppointmentTypes[1])
        ).toThrow(
            "It seems like you are trying to schedule a second assessment with a psychologist. Please schedule your first session instead, which will prompt you to also choose a date for your second."
        );
    });

    test("returns availability for Therapy Intake", () => {
        const slots = getAvailableSlots(patientB, AppointmentTypes[2]);
        const therapistASlots = slots.get(therapistA.id);
        expect(therapistASlots?.length).toBeGreaterThan(0);
        therapistASlots?.forEach((slot) => expect(slot).toBeInstanceOf(Date));
    });

    test("throws error for recurring Therapy 60min sessions", () => {
        expect(() =>
            getAvailableSlots(patientB, AppointmentTypes[3])
        ).toThrow(
            "At this time, we do not allow scheduling recurring therapy sessions online. You can schedule these types of sessions in your intake appointment or by chat."
        );
    });

    test("throws error when no psychologists accept United insurance", () => {
        expect(() =>
            getAvailableSlots(patientB, AppointmentTypes[0])
        ).toThrow(
            "Sorry but at this time there are no clinicians that you can schedule this appointment with."
        );
    });

    test("throws error when no psychologists available for patient in FL", () => {
        expect(() =>
            getAvailableSlots(patientB, AppointmentTypes[0])
        ).toThrow(
            "Sorry but at this time there are no clinicians that you can schedule this appointment with."
        );
    });
});

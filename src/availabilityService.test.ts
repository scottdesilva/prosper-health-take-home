import { filterAvailabilityByCapacity } from "./availabilityService";
import { consolidateAppointmentSlots } from "./utils/appointmentUtility";

describe('availability service', () => {

    describe('(TASK 2) consolidating', () => {
        test('(TASK 2) consolidating dates duration 90', () => {
            const dates = [
                "2024-08-19T12:00:00.000Z",
                "2024-08-19T12:15:00.000Z",
                "2024-08-19T12:30:00.000Z",
                "2024-08-19T12:45:00.000Z",
                "2024-08-19T13:00:00.000Z",
                "2024-08-19T13:15:00.000Z",
                "2024-08-19T13:30:00.000Z",
            ];

            const consolidatedDates = consolidateAppointmentSlots(dates.map((d) => new Date(d)), 90);
            expect(consolidatedDates).toEqual([
                new Date("2024-08-19T12:00:00.000Z"),
                new Date("2024-08-19T13:30:00.000Z")
            ]);
        })

        test('consolidating dates duration 60', () => {
            const dates = [
                "2024-08-19T12:00:00.000Z",
                "2024-08-19T12:15:00.000Z",
                "2024-08-19T12:30:00.000Z",
                "2024-08-19T12:45:00.000Z",
                "2024-08-19T13:00:00.000Z",
                "2024-08-19T13:15:00.000Z",
                "2024-08-19T13:30:00.000Z",
            ];

            const consolidatedDates = consolidateAppointmentSlots(dates.map((d) => new Date(d)), 60);
            expect(consolidatedDates).toEqual([
                new Date("2024-08-19T12:00:00.000Z"),
                new Date("2024-08-19T13:00:00.000Z")
            ]);
        })

        test('consolidating single slot', () => {
            const dates = [
                "2024-08-19T12:00:00.000Z",
            ];

            const consolidatedDates = consolidateAppointmentSlots(dates.map(d => new Date(d)), 90);
            expect(consolidatedDates).toEqual([new Date("2024-08-19T12:00:00.000Z")]);
        });

        test('consolidating slots shorter than duration', () => {
            const dates = [
                "2024-08-19T12:00:00.000Z",
                "2024-08-19T12:30:00.000Z",
                "2024-08-19T12:45:00.000Z",
            ];

            const consolidatedDates = consolidateAppointmentSlots(dates.map(d => new Date(d)), 90);
            expect(consolidatedDates).toEqual([new Date("2024-08-19T12:00:00.000Z")]);
        });

        test('consolidating slots with last slot within duration', () => {
            const dates = [
                "2024-08-19T12:00:00.000Z",
                "2024-08-19T12:15:00.000Z",
                "2024-08-19T12:30:00.000Z",
                "2024-08-19T12:45:00.000Z",
                "2024-08-19T13:00:00.000Z",
                "2024-08-19T13:15:00.000Z",
                "2024-08-19T13:30:00.000Z",
                "2024-08-19T13:45:00.000Z",
            ];

            const consolidatedDates = consolidateAppointmentSlots(dates.map(d => new Date(d)), 90);
            expect(consolidatedDates).toEqual([
                new Date("2024-08-19T12:00:00.000Z"),
                new Date("2024-08-19T13:30:00.000Z")
            ]);
        });

        test('consolidating non-overlapping slots across multiple days', () => {
            const dates = [
                "2024-08-19T12:00:00.000Z",
                "2024-08-19T14:00:00.000Z",
                "2024-08-20T12:00:00.000Z",
                "2024-08-20T14:00:00.000Z",
            ];

            const consolidatedDates = consolidateAppointmentSlots(dates.map(d => new Date(d)), 90);
            expect(consolidatedDates).toEqual([
                new Date("2024-08-19T12:00:00.000Z"),
                new Date("2024-08-19T14:00:00.000Z"),
                new Date("2024-08-20T12:00:00.000Z"),
                new Date("2024-08-20T14:00:00.000Z"),
            ]);
        });
    })

    describe('(TASK 3) filter by capacity', () => {
        test('filters out slots that exceed clinician daily and weekly capacity', () => {
            const mockData = {
                appointments: [
                    new Date('2025-10-20T10:00:00Z'),
                    new Date('2025-10-20T13:00:00Z'),
                    new Date('2025-10-21T09:00:00Z'),
                    new Date('2025-10-23T09:00:00Z'),
                    new Date('2025-10-23T11:00:00Z'),
                ],
                maxDailyAppointments: 2,
                maxWeeklyAppointments: 6,
            };

            const mockSlots = [
                new Date('2025-10-20T14:00:00Z'), // Oct 20 - daily full -> removed
                new Date('2025-10-21T11:00:00Z'), // Oct 21 - has 1 appointment -> keep
                new Date('2025-10-22T09:00:00Z'), // Oct 22 - empty -> keep
                new Date('2025-10-23T14:00:00Z'), // Oct 23 - daily full -> removed
                new Date('2025-10-24T09:00:00Z'), // Oct 24 - empty -> keep
            ];

            const result = filterAvailabilityByCapacity({
                availability: mockSlots,
                appointmentDates: mockData.appointments,
                maxDailyAppointments: mockData.maxDailyAppointments,
                maxWeeklyAppointments: mockData.maxWeeklyAppointments,
            });

            expect(result).toEqual([
                new Date('2025-10-21T11:00:00Z'),
                new Date('2025-10-22T09:00:00Z'),
                new Date('2025-10-24T09:00:00Z')
            ]);

        });

        test('filters out all slots in a week that have reached weekly capacity', () => {
            // Simulate clinician already having 6 appointments in the same week (Mon-Sat)
            const fullWeekAppointments = [
                new Date('2025-10-20T09:00:00Z'), // Mon
                new Date('2025-10-21T09:00:00Z'),
                new Date('2025-10-22T09:00:00Z'),
                new Date('2025-10-23T09:00:00Z'),
                new Date('2025-10-24T09:00:00Z'),
                new Date('2025-10-25T09:00:00Z'), // Sat
            ];

            const mockData = {
                appointments: fullWeekAppointments,
                maxDailyAppointments: 3,
                maxWeeklyAppointments: 6,
            };

            const mockSlots = [
                new Date('2025-10-20T14:00:00Z'), // same week as above -> should be removed
                new Date('2025-10-22T11:00:00Z'), // same week -> removed
                new Date('2025-10-26T09:00:00Z'), // next week -> should remain
                new Date('2025-11-02T09:00:00Z'), // a later week -> remain
            ];

            const result = filterAvailabilityByCapacity({
                availability: mockSlots,
                appointmentDates: mockData.appointments,
                maxDailyAppointments: mockData.maxDailyAppointments,
                maxWeeklyAppointments: mockData.maxWeeklyAppointments,
            });

            expect(result).toEqual([
                new Date('2025-10-26T09:00:00Z'),
                new Date('2025-11-02T09:00:00Z')
            ]);
        });

        test('removes multi-day tuple if one date exceeds daily capacity', () => {
            const mockData = {
                appointments: [
                    new Date('2025-10-20T10:00:00Z'),
                    new Date('2025-10-20T13:00:00Z'),
                ],
                maxDailyAppointments: 2,
                maxWeeklyAppointments: 10,
            };

            const mockSlots: [Date, Date][] = [
                [new Date('2025-10-20T14:00:00Z'), new Date('2025-10-21T14:00:00Z')], // should be removed (first date full)
                [new Date('2025-10-22T14:00:00Z'), new Date('2025-10-23T14:00:00Z')], // should remain
            ];

            const result = filterAvailabilityByCapacity({
                availability: mockSlots,
                appointmentDates: mockData.appointments,
                maxDailyAppointments: mockData.maxDailyAppointments,
                maxWeeklyAppointments: mockData.maxWeeklyAppointments,
            });

            expect(result).toEqual([
                [new Date('2025-10-22T14:00:00Z'), new Date('2025-10-23T14:00:00Z')],
            ]);
        });

        test('skips daily/weekly checks when capacity is undefined', () => {
            const result = filterAvailabilityByCapacity({
                availability: [new Date('2025-10-20T09:00:00Z')],
                appointmentDates: [new Date('2025-10-20T10:00:00Z')],
            });
            expect(result).toEqual([new Date('2025-10-20T09:00:00Z')]);
        });

        test('removes tuple if adding both dates exceeds weekly capacity', () => {
            const mockData = {
                appointments: [
                    new Date('2025-10-20T09:00:00Z'),
                    new Date('2025-10-21T09:00:00Z'),
                    new Date('2025-10-22T09:00:00Z'),
                ],
                maxWeeklyAppointments: 4,
            };

            const mockSlots: [Date, Date][] = [
                [new Date('2025-10-23T09:00:00Z'), new Date('2025-10-28T09:00:00Z')],
                [new Date('2025-10-23T11:00:00Z'), new Date('2025-10-24T11:00:00Z')],
            ];

            const result = filterAvailabilityByCapacity({
                availability: mockSlots,
                appointmentDates: mockData.appointments,
                maxWeeklyAppointments: mockData.maxWeeklyAppointments,
            });

            // Only the first tuple fits exactly into the weekly capacity because adding the second would exceed the max (5 > 4)
            expect(result).toEqual([
                [new Date('2025-10-23T09:00:00Z'), new Date('2025-10-28T09:00:00Z')],
            ]);
        });

    });
})

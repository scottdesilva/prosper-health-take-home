import { AppointmentStatuses, AppointmentTypes } from "./appointment";
import { Clinician } from "./clinician";

export const psychologistA: Clinician = {
  id: "9c516382-c5b2-4677-a7ac-4e100fa35bdd",
  firstName: "Jane",
  lastName: "Doe",
  states: ["NY", "CA"],
  insurances: ["AETNA", "CIGNA"],
  clinicianType: "PSYCHOLOGIST",
  appointments: [],
  availableSlots: [],
  maxDailyAppointments: 2,
  maxWeeklyAppointments: 8,
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const psychologistB: Clinician = {
  id: "9c516382-c5b2-4677-a7ac-4e100fa35bdz",
  firstName: "Harry",
  lastName: "Potter",
  states: ["NY", "CA"],
  insurances: ["AETNA", "CIGNA"],
  clinicianType: "PSYCHOLOGIST",
  appointments: [],
  availableSlots: [],
  maxDailyAppointments: 2,
  maxWeeklyAppointments: 8,
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const therapistA: Clinician = {
  id: "9c516382-c5b2-4677-a7ac-4e100fa35bde",
  firstName: "Clint",
  lastName: "Ishan",
  states: ["FL"],
  insurances: ["UNITED"],
  clinicianType: "THERAPIST",
  appointments: [],
  availableSlots: [],
  maxDailyAppointments: 1,
  maxWeeklyAppointments: 2,
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const clinicians: Clinician[] = [psychologistA, psychologistB, therapistA];


/**
    ONLY USING THIS FOR MOCKING APPOINTMENTS
 */
export const getAppointmentsByClinicianId = (clinicianId: string) => {
  const mockData = [{
    id: 'a7ac',
    patientId: 'uuidv4',
    clinicianId: '9c516382-c5b2-4677-a7ac-4e100fa35bdd',
    scheduledFor: new Date("2024-08-19T12:00:00.000Z"),
    appointmentType: AppointmentTypes[0],
    status: AppointmentStatuses[0],
    createdAt: new Date(),
    updatedAt: new Date(),
  }, {
    id: 'b7ac',
    patientId: 'uuidv4',
    clinicianId: '9c516382-c5b2-4677-a7ac-4e100fa35bdd',
    scheduledFor: new Date("2024-08-20T12:00:00.000Z"),
    appointmentType: AppointmentTypes[0],
    status: AppointmentStatuses[4],
    createdAt: new Date(),
    updatedAt: new Date(),
  }, {
    id: 'c7ac',
    patientId: 'uuidv4',
    clinicianId: '9c516382-c5b2-4677-a7ac-4e100fa35bdd',
    scheduledFor: new Date("2024-08-21T12:00:00.000Z"),
    appointmentType: AppointmentTypes[0],
    status: AppointmentStatuses[0],
    createdAt: new Date(),
    updatedAt: new Date(),
  }, {
    id: 'd7ac',
    patientId: 'uuidv4',
    clinicianId: '9c516382-c5b2-4677-a7ac-4e100fa35bdz',
    scheduledFor: new Date("2024-08-19T12:00:00.000Z"),
    appointmentType: AppointmentTypes[0],
    status: AppointmentStatuses[0],
    createdAt: new Date(),
    updatedAt: new Date(),
  }, {
    id: 'e7ac',
    patientId: 'uuidv4',
    clinicianId: '9c516382-c5b2-4677-a7ac-4e100fa35bdz',
    scheduledFor: new Date("2024-08-20T12:00:00.000Z"),
    appointmentType: AppointmentTypes[0],
    status: AppointmentStatuses[0],
    createdAt: new Date(),
    updatedAt: new Date(),
  }, {
    id: 'f7ac',
    patientId: 'uuidv4',
    clinicianId: '9c516382-c5b2-4677-a7ac-4e100fa35bde',
    scheduledFor: new Date("2024-08-21T12:00:00.000Z"),
    appointmentType: AppointmentTypes[2],
    status: AppointmentStatuses[0],
    createdAt: new Date(),
    updatedAt: new Date(),
  }]

  return mockData.filter((appt) => appt.clinicianId === clinicianId)
}
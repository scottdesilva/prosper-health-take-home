import { AppointmentType, AppointmentTypes } from "./starter-code/appointment";
import { Patient } from "./starter-code/patient";
import { filterClinicians, getClinicianTypeByAppointmentType } from "./clinicianService";
import { filterAvailability } from "./availabilityService";
import { getAvailabilityByClinicianId } from "./starter-code/mock-slot-data";
import { getAppointmentsByClinicianId } from "./starter-code/mock-clinician";


export function getAvailableSlots(patient: Patient, appointmentType: AppointmentType, consolidate = true): Map<string, Date[] | [Date, Date][]> {
    const { state, insurance } = patient;
    const slots = new Map<string, Date[] | [Date, Date][]>(); // "clinicianId" => [availableSlots]

    checkValidAppointmentType(appointmentType)

    const validClinicianTypes = getClinicianTypeByAppointmentType(appointmentType)
    const matchingClinicians = filterClinicians({ state, insurance: [insurance], types: validClinicianTypes })
    if (matchingClinicians?.length === 0) {
        // TODO could maybe provide details on what the critical filter was (i.e. "no clinicians in your state at the moment")
        throw new Error('Sorry but at this time there are no clinicians that you can schedule this appointment with.')
    }

    for (const clinician of matchingClinicians) {
        const clinicianSlots = getAvailabilityByClinicianId(clinician.id);  // mocking availability
        clinician.appointments = getAppointmentsByClinicianId(clinician.id);  // mocking appointments
        const availableSlots = filterAvailability({
            slots: clinicianSlots,
            clinician,
            appointmentType,
            consolidate
        });
        slots.set(clinician.id, availableSlots);
    }
    return slots;
}

function checkValidAppointmentType(appointmentType: AppointmentType): void {
    if (appointmentType === AppointmentTypes[3]) throw new Error('At this time, we do not allow scheduling recurring therapy sessions online. You can schedule these types of sessions in your intake appointment or by chat.')
    if (appointmentType === AppointmentTypes[1]) throw new Error('It seems like you are trying to schedule a second assessment with a psychologist. Please schedule your first session instead, which will prompt you to also choose a date for your second.')
}


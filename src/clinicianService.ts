import { AppointmentType, AppointmentTypes } from "./starter-code/appointment";
import { Clinician, ClinicianType, ClinicianTypes } from "./starter-code/clinician";
import { clinicians } from "./starter-code/mock-clinician";
import { InsurancePayer } from "./starter-code/payer";
import { UsStateAbbreviation } from "./starter-code/us-states";

export interface ClinicianFilters { state?: UsStateAbbreviation, insurance?: InsurancePayer[], types?: ClinicianType[] }

/**
 * Return valid clinician types for specified appointment type
 */
export function getClinicianTypeByAppointmentType(appointmentType: AppointmentType): ClinicianType[] {
    const validTypes: ClinicianType[] = [];
    const isTherapist = [AppointmentTypes[2], AppointmentTypes[3]].some((type) => type === appointmentType);
    const isPsychologist = [AppointmentTypes[0], AppointmentTypes[1]].some((type) => type === appointmentType);

    if (isTherapist) validTypes.push(ClinicianTypes[0]);
    if (isPsychologist) validTypes.push(ClinicianTypes[1]);

    if (validTypes.length > 0) return validTypes;
    throw new Error(`Our clinicians currently don't provide support for this type of appointment: ${appointmentType}`)
}

export function filterClinicians({ state, insurance, types }: ClinicianFilters): Clinician[] {
    return clinicians.filter((clin) =>
        (types && types.some((type) => clin.clinicianType === type)) &&
        // check if clinician accepts one of patient's insurances
        (insurance && insurance.some((insuranceFilter) => clin.insurances.some((i) => i === insuranceFilter))) &&
        (state && clin.states.some((s) => s === state))
    )
}
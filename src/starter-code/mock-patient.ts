import { Patient } from "./patient";

export const patientA: Patient = {
  id: "some-uuidv4",
  firstName: "Byrne",
  lastName: "Hollander",
  state: "NY",
  insurance: "AETNA",
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const patientB: Patient = {
  id: "another-uuidv4",
  firstName: "Miles",
  lastName: "Morales",
  state: "FL",
  insurance: "UNITED",
  createdAt: new Date(),
  updatedAt: new Date(),
};
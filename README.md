# Prosper Health Take Home

Scott De Silva

# Project Structure

`/starter-code` – Contains mock data and type definitions

`/utils` – Helper utilities for working with dates and appointments

`scheduler.ts` – Main entry point for orchestrating the scheduling flow

`clinicianService.ts` – Handles clinician filtering and determining valid clinician types for a given appointment

`availabilityService.ts` – Core business logic for determining valid clinician availability

`assessmentService.ts` – Business logic specific to assessment session scheduling

# Testing

Run all tests with `npx jest`
Run specific suites using `npx jest src/availabilityService.test.ts` or `npx jest src/scheduler.test.ts`

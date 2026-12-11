import { z } from "zod";

export const bookingSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  phoneNumber: z
    .string()
    .regex(/^\d{8}$/, "Enter exactly 8 digits, e.g. 99112233."),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
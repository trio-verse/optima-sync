
import { z } from "zod";

export const organizationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Name must be at least 3 characters long.")
    .max(100, "Name must not exceed 100 characters."),

  email: z
    .string()
    .trim()
    .min(1, "Email address is required.")
    .email("Please enter a valid email address."),

  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required.")
    .regex(/^[0-9]+$/, "Phone number must contain only numbers.")
    .min(6, "Phone number must be at least 6 digits.")
    .max(13, "Phone number must not exceed 13 digits."),

  address: z
    .string()
    .trim()
    .min(1, "Address is required.")
    .max(255, "Address must not exceed 255 characters."),

  description: z
    .string()
    .trim()
    .min(1, "Description is required.")
    .max(1000, "Description must not exceed 1000 characters."),
});

export type OrganizationFormValues = z.infer<
  typeof organizationSchema
>;

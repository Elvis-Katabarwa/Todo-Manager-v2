import { z } from "zod";

export const registerSchema = z
  .object({
    first_name: z
      .string()
      .trim()
      .min(2, "First name should have at least 2 characters.")
      .max(30, "First name should not have more than 30 characters."),
    last_name: z
      .string()
      .trim()
      .min(2, " first_name")
      .max(30, "last name should not have more than 30 characters."),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .pipe(z.email({ error: "Invalid email address." })),
    password: z
      .string()
      .min(8, "Password must have at least 8 characters.")
      .max(30, "Password should not have more than 30 characters"),
    confirmPassword: z
      .string()
      .min(8, "Confirm password must have at least 8 characters.")
      .max(30, "Confirm password should not have more than 30 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match.",
  });

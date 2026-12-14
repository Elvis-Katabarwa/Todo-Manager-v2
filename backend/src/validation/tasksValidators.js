import { z } from "zod";

export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Title should have at least 5 characters.")
    .max(30, "Title should not have more than 30 characters."),
  description: z
    .string()
    .trim()
    .min(10, " Description should have at least 10 characters.")
    .max(100, "Description should not have more than 100 characters."),
  is_Completed: z.boolean().default(false),
  status: z.enum(["TODO", "IN_PROGRESS", "DONE"]).default("TODO"),
});

export const updateTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Title should have at least 5 characters.")
    .max(30, "Title should not have more than 30 characters.")
    .optional(),
  description: z
    .string()
    .trim()
    .min(10, " Description should have at least 10 characters.")
    .max(100, "Description should not have more than 100 characters.")
    .optional(),
  is_Completed: z.boolean(),
  status: z.enum(["TODO", "IN_PROGRESS", "DONE"]),
});

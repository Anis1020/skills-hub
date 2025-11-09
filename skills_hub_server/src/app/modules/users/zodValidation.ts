import { z } from "zod";

// Define the specific roles allowed in the application
const Role = z.union([
  z.literal("Student"),
  z.literal("Instructor"),
  z.literal("Admin"),
]);

export const createUserSchema = z
  .object({
    // --- REQUIRED FIELDS ---

    firstName: z
      .string()
      .min(2, { message: "First name must be at least 2 characters." })
      .trim(),

    email: z
      .string()
      .email({ message: "Invalid email address format." })
      .toLowerCase()
      .trim(),

    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters." }),

    // --- OPTIONAL FIELDS (All others are now optional) ---

    // Basic Info
    lastName: z.string().optional().or(z.literal("")),
    phone: z
      .string()
      .optional()
      .or(z.literal(""))
      .refine((val) => !val || /^\+?[0-9\s-]{7,20}$/.test(val), {
        message: "Invalid phone number format.",
      }),

    // Profile Details
    avatarUrl: z
      .string()
      .url({ message: "Must be a valid URL for the avatar." })
      .optional()
      .or(z.literal("")),

    bio: z
      .string()
      .max(500, { message: "Bio cannot exceed 500 characters." })
      .optional()
      .or(z.literal("")),

    // Skills: Handle optional string input, transform to array, and default to []
    skills: z
      .string()
      .optional()
      .transform((val) => {
        if (!val || val.length === 0) {
          return [];
        }
        return val
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s.length > 0);
      })
      .pipe(z.array(z.string())) // Ensures the result is a validated string array
      .default([]), // Guarantees an empty array if input is missing

    // Administrative Defaults (If not provided by the form, Zod provides the default)
    roles: z.array(Role).optional().default(["Student"]), // Default to 'Student' if not specified

    isActive: z.boolean().optional().default(true),

    // Read-Only/Internal Fields (Should be excluded from the form payload)
    passwordHash: z.string().optional(),
    lastLogin: z.string().datetime().optional(),
  })
  .strict();

export const updateUserSchema = z
  .object({
    firstName: z
      .string()
      .min(2, { message: "First name must be at least 2 characters." }),
    lastName: z.string().optional(),
    email: z.string().email({ message: "Invalid email address format." }),
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters." })
      .optional(),
    roles: z
      .array(Role)
      .min(1, { message: "User must have at least one role assigned." })
      .optional(),
    isActive: z.boolean().optional(),
    avatarUrl: z
      .string()
      .url({ message: "Must be a valid URL for the avatar." })
      .optional()
      .or(z.literal("")),
    bio: z
      .string()
      .max(500, { message: "Bio cannot exceed 500 characters." })
      .optional(),
    phone: z
      .string()
      .optional()
      .nullable()
      .refine((val) => !val || /^\+?[0-9\s-]{7,20}$/.test(val), {
        message: "Invalid phone number format.",
      }),
    passwordHash: z.string().optional(),
    lastLogin: z.string().datetime().optional(),

    // --- CORRECTION APPLIED HERE ---
    skills: z
      .string() // Start with expecting a string from the form
      .optional() // The input from the form might be undefined
      .transform((val) => {
        // If the value is null, undefined, or an empty string, return an empty array.
        if (!val) {
          return [];
        }
        // If there is a string, process it:
        // 1. Split by comma
        // 2. Trim whitespace
        // 3. Filter out any resulting empty strings
        return val
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s.length > 0);
      })
      .pipe(z.array(z.string().min(1))), // Now, pipe the resultant array to validate its contents
    // NOTE: If you don't need to validate the content of the strings in the array,
    // you can simply return the array in transform and skip the pipe:
    // .transform(val => {...}).default([])
    // (However, using pipe() is good practice if you want array element-level validation.)
  })
  .strict();

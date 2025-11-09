"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUserSchema = exports.createUserSchema = void 0;
const zod_1 = require("zod");
// Define the specific roles allowed in the application
const Role = zod_1.z.union([
    zod_1.z.literal("Student"),
    zod_1.z.literal("Instructor"),
    zod_1.z.literal("Admin"),
]);
exports.createUserSchema = zod_1.z
    .object({
    // --- REQUIRED FIELDS ---
    firstName: zod_1.z
        .string()
        .min(2, { message: "First name must be at least 2 characters." })
        .trim(),
    email: zod_1.z
        .string()
        .email({ message: "Invalid email address format." })
        .toLowerCase()
        .trim(),
    password: zod_1.z
        .string()
        .min(6, { message: "Password must be at least 6 characters." }),
    // --- OPTIONAL FIELDS (All others are now optional) ---
    // Basic Info
    lastName: zod_1.z.string().optional().or(zod_1.z.literal("")),
    phone: zod_1.z
        .string()
        .optional()
        .or(zod_1.z.literal(""))
        .refine((val) => !val || /^\+?[0-9\s-]{7,20}$/.test(val), {
        message: "Invalid phone number format.",
    }),
    // Profile Details
    avatarUrl: zod_1.z
        .string()
        .url({ message: "Must be a valid URL for the avatar." })
        .optional()
        .or(zod_1.z.literal("")),
    bio: zod_1.z
        .string()
        .max(500, { message: "Bio cannot exceed 500 characters." })
        .optional()
        .or(zod_1.z.literal("")),
    // Skills: Handle optional string input, transform to array, and default to []
    skills: zod_1.z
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
        .pipe(zod_1.z.array(zod_1.z.string())) // Ensures the result is a validated string array
        .default([]), // Guarantees an empty array if input is missing
    // Administrative Defaults (If not provided by the form, Zod provides the default)
    roles: zod_1.z.array(Role).optional().default(["Student"]), // Default to 'Student' if not specified
    isActive: zod_1.z.boolean().optional().default(true),
    // Read-Only/Internal Fields (Should be excluded from the form payload)
    passwordHash: zod_1.z.string().optional(),
    lastLogin: zod_1.z.string().datetime().optional(),
})
    .strict();
exports.updateUserSchema = zod_1.z
    .object({
    firstName: zod_1.z
        .string()
        .min(2, { message: "First name must be at least 2 characters." }),
    lastName: zod_1.z.string().optional(),
    email: zod_1.z.string().email({ message: "Invalid email address format." }),
    password: zod_1.z
        .string()
        .min(6, { message: "Password must be at least 6 characters." })
        .optional(),
    roles: zod_1.z
        .array(Role)
        .min(1, { message: "User must have at least one role assigned." })
        .optional(),
    isActive: zod_1.z.boolean().optional(),
    avatarUrl: zod_1.z
        .string()
        .url({ message: "Must be a valid URL for the avatar." })
        .optional()
        .or(zod_1.z.literal("")),
    bio: zod_1.z
        .string()
        .max(500, { message: "Bio cannot exceed 500 characters." })
        .optional(),
    phone: zod_1.z
        .string()
        .optional()
        .nullable()
        .refine((val) => !val || /^\+?[0-9\s-]{7,20}$/.test(val), {
        message: "Invalid phone number format.",
    }),
    passwordHash: zod_1.z.string().optional(),
    lastLogin: zod_1.z.string().datetime().optional(),
    // --- CORRECTION APPLIED HERE ---
    skills: zod_1.z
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
        .pipe(zod_1.z.array(zod_1.z.string().min(1))), // Now, pipe the resultant array to validate its contents
    // NOTE: If you don't need to validate the content of the strings in the array,
    // you can simply return the array in transform and skip the pipe:
    // .transform(val => {...}).default([])
    // (However, using pipe() is good practice if you want array element-level validation.)
})
    .strict();

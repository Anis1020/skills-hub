"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const mongoose_1 = require("mongoose");
// Define the available roles as an enum for validation
const availableRoles = ["Student", "Instructor", "Admin"];
const userSchema = new mongoose_1.Schema({
    // --- 1. Basic Information ---
    firstName: {
        type: String,
        required: [true, "First name is required."],
        trim: true,
        minlength: [2, "First name must be at least 2 characters."],
    },
    lastName: {
        type: String,
        trim: true,
        default: "",
    },
    // --- 2. Contact & Identity ---
    email: {
        type: String,
        required: [true, "Email address is required."],
        unique: true, // Ensures no two users share the same email
        trim: true,
        lowercase: true,
        // Basic Mongoose email validation (Zod provides more robust format checking)
        match: [
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            "Please fill a valid email address",
        ],
    },
    phone: {
        type: String,
        trim: true,
        default: "",
        // You could add a custom phone number validation function here if needed
    },
    // --- 3. Security ---
    password: {
        type: String,
        // required: [true, "Password hash is required for security."],
    },
    // --- 4. Administrative/Status Fields ---
    roles: {
        type: [String], // Array of strings
        enum: availableRoles, // Must be one of the defined roles
        default: ["Student"], // Default role for new users
        validate: {
            validator: (v) => v && v.length > 0,
            message: "User must have at least one role assigned.",
        },
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    // --- 5. Profile Details ---
    avatarUrl: {
        type: String,
        trim: true,
        default: "",
        // You could add URL format validation if required
    },
    bio: {
        type: String,
        maxlength: [500, "Bio cannot exceed 500 characters."],
        default: "",
    },
    skills: {
        type: [String], // Array of strings
        default: [],
        trim: true,
    },
    // --- 6. Internal/Tracking Fields ---
    lastLogin: {
        type: Date,
        default: null, // Will be updated upon successful login
    },
}, {
    // Mongoose automatically adds 'createdAt' and 'updatedAt' fields
    timestamps: true,
});
// --- Creating the Mongoose Model ---
exports.UserModel = (0, mongoose_1.model)("User", userSchema);

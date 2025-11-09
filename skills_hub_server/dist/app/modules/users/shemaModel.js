"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const mongoose_1 = require("mongoose");
// Create the schema
const userSchema = new mongoose_1.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    roles: { type: [String], required: true },
    isActive: { type: Boolean, default: true },
    avatarUrl: { type: String },
    bio: { type: String },
    skills: { type: [String] },
    phone: { type: String },
    lastLogin: { type: String },
}, {
    timestamps: true,
});
// Create and export the model
exports.UserModel = (0, mongoose_1.model)("User", userSchema);

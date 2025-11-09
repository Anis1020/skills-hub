// --- Interface for Database Document (IUser) ---
export type Role = "Student" | "Instructor" | "Admin";

export interface IUser {
  // REQUIRED by Schema and Zod
  firstName: string;
  email: string;
  password: string;

  // Administrative/Status (Guaranteed by Schema defaults)
  roles: Role[];
  isActive: boolean;

  // Optional/Defaulted in DB
  lastName?: string;
  phone?: string;
  avatarUrl?: string;
  bio?: string;
  skills?: string[];

  // Timestamps
  lastLogin?: Date;
}

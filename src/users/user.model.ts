import { z } from 'zod';
<<<<<<< HEAD
=======

export type UserRole = 'user' | 'admin';
>>>>>>> sprint-5/h11-2-roles-protected-routes

export const userCreateSchema = z.object({
  email: z.string().trim().email().max(160),
  name: z.string().trim().min(1).max(120),
<<<<<<< HEAD
  password: z.string().min(6).max(128),
=======
  role: z.enum(['user', 'admin']).optional(),
>>>>>>> sprint-5/h11-2-roles-protected-routes
});

export const userLoginSchema = z.object({
  email: z.string().trim().email().max(160),
  password: z.string().min(1).max(128),
});

export type UserCreateInput = z.infer<typeof userCreateSchema>;
export type UserLoginInput = z.infer<typeof userLoginSchema>;

export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
}
<<<<<<< HEAD

export interface UserWithPassword extends User {
  passwordHash: string;
}
=======
>>>>>>> sprint-5/h11-2-roles-protected-routes

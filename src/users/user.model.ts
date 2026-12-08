import { z } from 'zod';

export type UserRole = 'user' | 'admin';

export const UserCreateInput = z.object({
  email: z.string().trim().email().max(160),
  name: z.string().trim().min(1).max(120),
  role: z.enum(['user', 'admin']).optional(),
});

export type UserCreate = z.infer<typeof UserCreateInput>;

export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
}

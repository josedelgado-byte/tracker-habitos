import { z } from 'zod';

export const UserCreateInput = z.object({
  email: z.string().trim().email().max(160),
  name: z.string().trim().min(1).max(120),
});

export type UserCreate = z.infer<typeof UserCreateInput>;

export interface User {
  id: number;
  email: string;
  name: string;
  createdAt: string;
}
import { z } from 'zod';

export const HabitCreateInput = z.object({
  userId: z.coerce.number().int().positive(),
  title: z.string().trim().min(1).max(120),
  category: z.string().trim().min(1).max(60),
  dailyTarget: z.coerce.number().int().positive().max(1000).default(1),
  active: z.boolean().default(true),
});

export const HabitUpdateInput = z.object({
  title: z.string().trim().min(1).max(120).optional(),
  category: z.string().trim().min(1).max(60).optional(),
  dailyTarget: z.coerce.number().int().positive().max(1000).optional(),
  active: z.boolean().optional(),
});

export type HabitCreate = z.infer<typeof HabitCreateInput>;
export type HabitUpdate = z.infer<typeof HabitUpdateInput>;

export interface Habit {
  id: number;
  userId: number;
  title: string;
  category: string;
  dailyTarget: number;
  active: boolean;
  createdAt: string;
}
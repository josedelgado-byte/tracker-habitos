import { runInTransaction } from '../shared/db.ts';
import type { Pool } from '../shared/db.ts';
import type { Habit, HabitCreate, HabitUpdate } from './habit.model.ts';

type HabitRow = {
  id: number;
  user_id: number;
  title: string;
  category: string;
  daily_target: number;
  active: boolean;
  created_at: Date;
};

const COLUMNS = 'id, user_id, title, category, daily_target, active, created_at';

function toHabit(row: HabitRow): Habit {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    category: row.category,
    dailyTarget: row.daily_target,
    active: row.active,
    createdAt: row.created_at.toISOString(),
  };
}

export function createHabitRepository(pool: Pool) {
  async function findAll(): Promise<Habit[]> {
    const { rows } = await pool.query<HabitRow>(
      `SELECT ${COLUMNS} FROM habits ORDER BY created_at DESC, id DESC LIMIT 500`
    );
    return rows.map(toHabit);
  }

  async function findById(id: number): Promise<Habit | null> {
    const { rows } = await pool.query<HabitRow>(
      `SELECT ${COLUMNS} FROM habits WHERE id = $1`,
      [id]
    );
    return rows[0] ? toHabit(rows[0]) : null;
  }

  async function create(input: HabitCreate): Promise<Habit> {
    const { rows } = await pool.query<HabitRow>(
      `INSERT INTO habits (user_id, title, category, daily_target, active)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING ${COLUMNS}`,
      [input.userId, input.title, input.category, input.dailyTarget, input.active]
    );
    return toHabit(rows[0]);
  }

  async function update(id: number, input: HabitUpdate): Promise<Habit | null> {
    const current = await findById(id);
    if (!current) {
      return null;
    }

    const nextTitle = input.title ?? current.title;
    const nextCategory = input.category ?? current.category;
    const nextDailyTarget = input.dailyTarget ?? current.dailyTarget;
    const nextActive = input.active ?? current.active;

    const { rows } = await pool.query<HabitRow>(
      `UPDATE habits
       SET title = $2, category = $3, daily_target = $4, active = $5
       WHERE id = $1
       RETURNING ${COLUMNS}`,
      [id, nextTitle, nextCategory, nextDailyTarget, nextActive]
    );
    return rows[0] ? toHabit(rows[0]) : null;
  }

  async function remove(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM habits WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  }

    async function getCategoryReport(): Promise<HabitCategoryReportRow[]> {
    const { rows } = await pool.query<{
      category: string;
      habit_count: string | number;
      total_target: string | number;
      total_completed: string | number;
    }>(
      `SELECT
         h.category,
         COUNT(DISTINCT h.id) AS habit_count,
         COALESCE(SUM(DISTINCT h.daily_target), 0) AS total_target,
         COALESCE(SUM(hl.completed_count), 0) AS total_completed
       FROM habits h
       LEFT JOIN habit_logs hl ON hl.habit_id = h.id
       GROUP BY h.category
       ORDER BY h.category ASC`
    );

    return rows.map((r: { category: string; habit_count: string | number; total_target: string | number; total_completed: string | number }) => ({
      category: r.category,
      habitCount: Number(r.habit_count),
      totalTarget: Number(r.total_target),
      totalCompleted: Number(r.total_completed),
    }));
  }

  
  async function createWithInitialLog(
    input: HabitCreate,
    initialCompletedCount = 0,
    logDate: string = new Date().toISOString().slice(0, 10)
  ): Promise<Habit> {
    return runInTransaction(pool, async (client) => {
      const { rows } = await client.query<HabitRow>(
        `INSERT INTO habits (user_id, title, category, daily_target, active) VALUES ($1, $2, $3, $4, $5) RETURNING ${COLUMNS}`,
        [input.userId, input.title, input.category ?? 'general', input.dailyTarget ?? 1, input.active ?? true]
      );
      const created = toHabit(rows[0]);
      await client.query(
        `INSERT INTO habit_logs (habit_id, log_date, completed_count) VALUES ($1, $2::date, $3) ON CONFLICT (habit_id, log_date) DO UPDATE SET completed_count = habit_logs.completed_count + EXCLUDED.completed_count`,
        [created.id, logDate, initialCompletedCount]
      );
      return created;
    });
  }

  return { findAll, findById, create, update, remove, getCategoryReport, createWithInitialLog };
}


export type HabitCategoryReportRow = {
  category: string;
  habitCount: number;
  totalTarget: number;
  totalCompleted: number;
};



export type HabitRepository = ReturnType<typeof createHabitRepository>;
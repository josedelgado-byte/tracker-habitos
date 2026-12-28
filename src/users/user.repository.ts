import type { Pool } from '../shared/db.ts';
import type { User, UserRole, UserWithPassword } from './user.model.ts';

interface UserDbRow {
  id: number;
  email: string;
  name: string;
  role?: UserRole;
  created_at: Date | string;
}

interface UserAuthDbRow extends UserDbRow {
  password_hash: string;
}

function toUser(row: UserDbRow): User {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    role: row.role ?? 'user',
    createdAt: row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at),
  };
}

export function createUserRepository(pool: Pool) {
  return {
    async createWithPassword(input: {
      email: string;
      name: string;
      passwordHash: string;
    }): Promise<User> {
      const normalizedEmail = input.email.trim().toLowerCase();
      const { rows } = await pool.query<UserDbRow>(
        `INSERT INTO users (email, name, password_hash)
         VALUES ($1, $2, $3)
         RETURNING id, email, name, created_at`,
        [normalizedEmail, input.name.trim(), input.passwordHash],
      );
      return toUser(rows[0]);
    },

    async findByEmailWithPassword(email: string): Promise<UserWithPassword | null> {
      const normalizedEmail = email.trim().toLowerCase();
      const { rows } = await pool.query<UserAuthDbRow>(
        `SELECT id, email, name, password_hash, created_at
         FROM users
         WHERE LOWER(email) = $1
         LIMIT 1`,
        [normalizedEmail],
      );
      if (!rows[0]) return null;
      return {
        ...toUser(rows[0]),
        passwordHash: rows[0].password_hash,
      };
    },
  };
}


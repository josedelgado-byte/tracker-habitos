import { Pool, type PoolClient } from 'pg';

// Conexión a PostgreSQL con el driver 'pg', sin ORM.
// Un Pool reutiliza conexiones abiertas en vez de abrir una por cada consulta.

export type { Pool, PoolClient };

export function createPool(connectionString: string): Pool {
  return new Pool({ connectionString, max: 10 });
}

export async function runInTransaction<T>(
  pool: Pool,
  work: (client: PoolClient) => Promise<T>
): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await work(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    try {
      await client.query('ROLLBACK');
    } catch (rollbackErr) {
      void rollbackErr;
    }
    throw err;
  } finally {
    client.release();
  }
}

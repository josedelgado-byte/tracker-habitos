// Datos de prueba (historia H10.3). Ejecuta: npm run seed
//
// Genera 10.000 registros en total con consultas SQL usando generate_series.
// El script es reproducible: borra lo anterior y siempre deja los mismos datos.
import pg from 'pg';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('Falta DATABASE_URL. Copia .env.example a .env.');
  process.exit(1);
}

const TOTAL = 10_000;
const client = new pg.Client({ connectionString: url });
await client.connect();

try {
  await client.query('BEGIN');
  await client.query('TRUNCATE TABLE habit_tags, habit_logs, habits, tags, users RESTART IDENTITY CASCADE');

  await client.query(
    `
    WITH ins_users AS (
      INSERT INTO users (email, name)
      SELECT
        'usuario' || g || '@habitos.local',
        'Usuario ' || g
      FROM generate_series(1, 100) AS g
      RETURNING id
    ),
    ins_habits AS (
      INSERT INTO habits (user_id, title, category, daily_target, active)
      SELECT
        u.id,
        'Hábito ' || g,
        CASE (g % 4)
          WHEN 0 THEN 'Salud'
          WHEN 1 THEN 'Estudio'
          WHEN 2 THEN 'Productividad'
          ELSE 'Bienestar'
        END,
        (g % 5) + 1,
        (g % 7) <> 0
      FROM generate_series(1, 900) AS g
      JOIN ins_users u
        ON u.id = ((g - 1) % 100) + 1
      RETURNING id
    ),
    ins_logs AS (
      INSERT INTO habit_logs (habit_id, log_date, completed_count)
      SELECT
        h.id,
        (CURRENT_DATE - (((g - 1) / 900) + 1))::date,
        ((g % 4) + 1)
      FROM generate_series(1, 8500) AS g
      JOIN ins_habits h
        ON h.id = ((g - 1) % 900) + 1
      RETURNING id
    ),
    ins_tags AS (
      INSERT INTO tags (name, color)
      SELECT
        'etiqueta-' || g,
        CASE (g % 3)
          WHEN 0 THEN '#22c55e'
          WHEN 1 THEN '#3b82f6'
          ELSE '#f59e0b'
        END
      FROM generate_series(1, 50) AS g
      RETURNING id
    )
    INSERT INTO habit_tags (habit_id, tag_id)
    SELECT DISTINCT
      h.id,
      t.id
    FROM generate_series(1, 450) AS g
    JOIN ins_habits h
      ON h.id = ((g - 1) % 900) + 1
    JOIN ins_tags t
      ON t.id = ((g - 1) % 50) + 1
    `
  );

  await client.query('COMMIT');
  console.log(`${TOTAL.toLocaleString('es-VE')} registros de prueba insertados.`);
} catch (err) {
  await client.query('ROLLBACK');
  console.error('No se pudieron cargar los datos:', (err as Error).message);
  process.exitCode = 1;
} finally {
  await client.end();
}
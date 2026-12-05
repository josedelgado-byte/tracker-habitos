-- Migracion 003: Indices para consultas y reportes de habitos (H10.5)
CREATE INDEX IF NOT EXISTS idx_habits_category
  ON habits (category);

CREATE INDEX IF NOT EXISTS idx_habits_user_active
  ON habits (user_id, active);

CREATE INDEX IF NOT EXISTS idx_habit_logs_log_date
  ON habit_logs (log_date DESC);

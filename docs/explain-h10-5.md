# H10.5 — Indices en PostgreSQL y analisis con EXPLAIN

## Indices creados (migrations/003_indexes.sql)
- `idx_habits_category` en `habits (category)`: acelera filtros y agrupaciones por categoria (incluyendo el reporte con `JOIN` y `GROUP BY`).
- `idx_habits_user_active` en `habits (user_id, active)`: acelera consultas de habitos activos por usuario.
- `idx_habit_logs_log_date` en `habit_logs (log_date DESC)`: acelera busquedas y ordenamientos recientes por fecha de registro.

## Comparativa ANTES vs DESPUES (EXPLAIN / EXPLAIN ANALYZE)

### 1. Consulta por categoria y reporte con JOIN + GROUP BY
- **Antes del indice**: `Seq Scan on habits` (y posible `Sort` en memoria/disco al agrupar por `category` sin indice en `habits(category)`).
- **Despues del indice**: `Index Scan` o `Index Only Scan` usando `idx_habits_category` cuando el filtro/orden o plan de acceso lo favorece, reduciendo filas examinadas y costo estimado en tablas grandes.

### 2. Consulta de registros por fecha (habit_logs)
- **Antes del indice**: `Seq Scan on habit_logs` seguido de `Sort Key: log_date DESC`.
- **Despues del indice**: `Index Scan Backward using idx_habit_logs_log_date on habit_logs`, evitando el paso de ordenamiento explicito.

> Nota: En tablas con muy pocas filas (por ejemplo en pruebas locales), el planificador de PostgreSQL puede elegir `Seq Scan` porque es mas barato que saltar por indice; al crecer el volumen de datos o ejecutar `EXPLAIN (ANALYZE, BUFFERS)` en tu instancia de PostgreSQL, pega aqui la salida real para dejarla registrada.

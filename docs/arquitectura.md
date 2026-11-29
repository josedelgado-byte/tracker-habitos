# Arquitectura — Tracker de hábitos

## Principio: Screaming Architecture

La estructura de src/ organiza el código por **funcionalidades del negocio** (y no por capas técnicas como controllers/, models/ o services/), de modo que la estructura del proyecto comunique directamente qué hace el producto:

- src/habits/ — Gestión de hábitos diarios (habit.model.ts, habit.repository.ts, habit.routes.ts, habit.view.ts).
- src/habit-logs/ — Registro y seguimiento de cumplimiento diario (habit-log.model.ts, habit-log.repository.ts, habit-log.routes.ts, habit-log.view.ts).
- src/tags/ — Etiquetas y clasificación N:M de hábitos (	ag.model.ts, 	ag.repository.ts, 	ag.routes.ts, 	ag.view.ts).
- src/users/ — Usuarios propietarios de hábitos (user.model.ts, user.repository.ts, user.routes.ts, user.view.ts).
- src/app/ — Configuración del servidor HTTP, composición de rutas y entrada web.
- src/shared/ — Utilidades transversales (conexión a PostgreSQL, configuración, logger y estructuras de datos).

## Diagrama

```mermaid
flowchart TD
  Web[Cliente Web / API REST] --> App[src/app]
  App --> Habits[src/habits]
  App --> HabitLogs[src/habit-logs]
  App --> Tags[src/tags]
  App --> Users[src/users]
  Habits --> Shared[src/shared/db]
  HabitLogs --> Shared
  Tags --> Shared
  Users --> Shared
  Shared --> PG[(PostgreSQL)]

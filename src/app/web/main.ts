// Punto de entrada del frontend. Solo arranca las pantallas de cada funcionalidad;
// la lÃ³gica de cada una vive en su propia carpeta (src/tasks, src/sales, src/productsâ€¦).
import { startTaskView } from '../../tasks/task.view.ts';

startTaskView();


async function renderHabitCategoryReport(): Promise<void> {
  const container = document.getElementById('habit-report-container');
  if (!container) return;

  try {
    const res = await fetch('/api/habits/report');
    if (!res.ok) throw new Error('Error al cargar reporte');
    const json = await res.json();
    const rows: Array<{
      category: string;
      habitCount: number;
      totalTarget: number;
      totalCompleted: number;
    }> = Array.isArray(json?.data) ? json.data : [];

    if (rows.length === 0) {
      container.innerHTML = '<p class="muted">Sin datos de hábitos para agrupar.</p>';
      return;
    }

    const bodyHtml = rows
      .map(
        (r) =>
          `<tr><td>${r.category}</td><td>${r.habitCount}</td><td>${r.totalTarget}</td><td>${r.totalCompleted}</td></tr>`
      )
      .join('');

    container.innerHTML = `
      <table class="report-table">
        <thead>
          <tr><th>Categoría</th><th>Hábitos</th><th>Meta</th><th>Completados</th></tr>
        </thead>
        <tbody>${bodyHtml}</tbody>
      </table>
    `;
  } catch {
    container.innerHTML = '<p class="muted">Reporte disponible al conectar con la base de datos.</p>';
  }
}

void renderHabitCategoryReport();
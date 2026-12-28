// Punto de entrada del servidor.
// Node.js ejecuta este archivo TypeScript directamente (borra los tipos al cargar),
// por eso no hace falta compilar el backend.
import { loadConfig } from '../shared/config.ts';
import { createPool } from '../shared/db.ts';
import { createApp } from './create-app.ts';
import { logger } from '../shared/logger.ts';

const config = loadConfig();
const pool = createPool(config.databaseUrl);
const app = createApp(pool);

const server = app.listen(config.port, () => {
  logger.info(`API escuchando en http://localhost:${config.port}`);
});

// â”€â”€ Unidad 4: manejo de seÃ±ales â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Ctrl+C en la terminal envÃ­a SIGINT. Docker y los servidores en la nube envÃ­an
// SIGTERM antes de apagar el contenedor. Si no las atendemos, el proceso muere
// a mitad de una peticiÃ³n y se pueden perder datos.
let closing = false;

function flushPendingAndCloseLogs(signal: NodeJS.Signals): void {
  try {
    // Espacio reservado para guardar estado pendiente antes de cerrar el log
  } catch (err) {
    logger.error('Error al cerrar logs antes de salir', err);
  } finally {
    logger.close();
  }
}

function shutdown(signal: NodeJS.Signals): void {
  if (closing) return;
  closing = true;
  logger.info(`Recibida ${signal}: cerrando de forma ordenadaâ€¦`);

  // TODO H6.1: guarda aquÃ­ lo pendiente y cierra tus descriptores de archivo
  // (por ejemplo, el log de operaciones de H5.2) antes de terminar.

  server.close(async (error) => {
    await pool.end();
    logger.info('Cierre limpio: conexiones y servidor cerrados.');
    process.exit(error ? 1 : 0);
  });

  // Si algo se queda colgado, salimos a la fuerza a los 10 segundos.
  setTimeout(() => {
    logger.error('El cierre tardÃ³ demasiado; forzando la salida.');
    process.exit(1);
  }, 10_000).unref();
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);



import type { Request, Response, NextFunction } from 'express';
import type { UserRole } from '../users/user.model.js';

export function requireRole(...allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const rawRole = req.header('x-user-role');
    const role: UserRole = rawRole === 'admin' ? 'admin' : 'user';

    if (!allowedRoles.includes(role)) {
      res.status(403).json({ error: 'Acceso denegado: se requiere permiso de administrador' });
      return;
    }

    next();
  };
}

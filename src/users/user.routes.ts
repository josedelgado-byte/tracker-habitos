<<<<<<< HEAD
﻿import { Router, type NextFunction, type Request, type Response } from 'express';
import { hashPassword, verifyPassword } from '../shared/password.ts';
import { userCreateSchema, userLoginSchema } from './user.model.ts';
import type { createUserRepository } from './user.repository.ts';

type UserRepository = ReturnType<typeof createUserRepository>;

function isPgUniqueViolation(err: unknown): boolean {
  return typeof err === 'object' && err !== null && 'code' in err && err.code === '23505';
}

export function createUserRouter(userRepo: UserRepository) {
  const router = Router();

  router.post('/register', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const input = userCreateSchema.parse(req.body);
      const passwordHash = await hashPassword(input.password);
      const user = await userRepo.createWithPassword({
        email: input.email,
        name: input.name,
        passwordHash,
      });
      res.status(201).json({ user });
    } catch (err) {
      if (isPgUniqueViolation(err)) {
        res.status(409).json({ error: 'El correo ya está registrado' });
        return;
      }
      next(err);
    }
  });

  router.post('/login', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const input = userLoginSchema.parse(req.body);
      const existing = await userRepo.findByEmailWithPassword(input.email);
      if (!existing) {
        res.status(401).json({ error: 'Credenciales inválidas' });
        return;
      }

      const valid = await verifyPassword(input.password, existing.passwordHash);
      if (!valid) {
        res.status(401).json({ error: 'Credenciales inválidas' });
        return;
      }

      const { passwordHash: _omitted, ...user } = existing;
      res.status(200).json({ user });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
=======
﻿import { Router } from 'express';
import { requireRole } from '../shared/auth-role.js';

export const userRouter = Router();

userRouter.get('/admin-check', requireRole('admin'), (_req, res) => {
  res.status(200).json({ ok: true, message: 'Acceso concedido para rol admin' });
});
>>>>>>> sprint-5/h11-2-roles-protected-routes

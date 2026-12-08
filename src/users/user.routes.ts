import { Router } from 'express';
import { requireRole } from '../shared/auth-role.js';

export const userRouter = Router();

userRouter.get('/admin-check', requireRole('admin'), (_req, res) => {
  res.status(200).json({ ok: true, message: 'Acceso concedido para rol admin' });
});

import { Router } from 'express';
import { z } from 'zod';
import { HabitCreateInput, HabitUpdateInput } from './habit.model.ts';
import type { HabitRepository } from './habit.repository.ts';

const IdParam = z.coerce.number().int().positive();

export function createHabitRouter(habits: HabitRepository): Router {
  const router = Router();

  router.get('/report', async (_req, res, next) => { try { const report = await habits.getCategoryReport(); res.json({ data: report }); } catch (err) { next(err); } });
  router.get('/', async (_req, res) => {
    res.json(await habits.findAll());
  });

  router.get('/:id', async (req, res) => {
    const habit = await habits.findById(IdParam.parse(req.params.id));
    if (!habit) {
      res.status(404).json({ error: 'HÃƒÂ¡bito no encontrado' });
      return;
    }
    res.json(habit);
  });

  router.post('/', async (req, res) => {
    const input = HabitCreateInput.parse(req.body);
    res.status(201).json(await habits.create(input));
  });

  router.put('/:id', async (req, res) => {
    const habit = await habits.update(IdParam.parse(req.params.id), HabitUpdateInput.parse(req.body));
    if (!habit) {
      res.status(404).json({ error: 'HÃƒÂ¡bito no encontrado' });
      return;
    }
    res.json(habit);
  });

  router.delete('/:id', async (req, res) => {
    const removed = await habits.remove(IdParam.parse(req.params.id));
    res.status(removed ? 204 : 404).end();
  });

  return router;
}
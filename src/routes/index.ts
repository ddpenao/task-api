import { Router } from 'express';
import { taskRouter } from './task.routes';
import { authRouter } from './auth.routes';

/**
 * Router raíz de la API v1.
 * Agrupa todos los sub-routers bajo /api/v1
 *
 * /api/v1/auth/register
 * /api/v1/auth/login
 * /api/v1/tasks
 * /api/v1/tasks/:id
 */
export const apiRouter = Router();

apiRouter.use('/auth',  authRouter);
apiRouter.use('/tasks', taskRouter);

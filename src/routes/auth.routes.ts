import { Router } from 'express';
import { z } from 'zod';
import { authLimiter }   from '../middleware/rateLimiter';
import { validateBody }  from '../middleware/validate.middleware';
import * as AC from '../controllers/auth.controller';

// Schema de validación para credenciales
const authSchema = z.object({
  email:    z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export const authRouter = Router();

// POST /auth/register — aplica rate limiting estricto + validación
authRouter.post('/register', authLimiter, validateBody(authSchema), AC.register);

// POST /auth/login — aplica rate limiting estricto + validación
authRouter.post('/login', authLimiter, validateBody(authSchema), AC.login);

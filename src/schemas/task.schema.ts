import { z } from 'zod';

export const createTaskSchema = z.object({
  title:       z.string().min(1, 'El título es requerido').max(255),
  description: z.string().max(1000).optional(),
  priority:    z.enum(['low', 'medium', 'high']).default('medium'),
});

export const updateTaskSchema = createTaskSchema
  .partial()
  .extend({ completed: z.boolean().optional() });

// src/middleware/validate.middleware.ts
import { ZodSchema } from 'zod';
import { Request, Response, NextFunction } from 'express';

export const validateBody = (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({
        success: false,
        message: 'Error de validación',
        errors: result.error.flatten().fieldErrors
      });
      return;
    }
    req.body = result.data;
    next();
  };
import { Request, Response } from 'express';
import { supabase } from '../config/database';

/**
 * Controllers de autenticación — delegan en Supabase Auth.
 * Express 5: async sin try/catch — errores van al error handler.
 */

export const register = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  const { data, error } = await supabase.auth.signUp({ email, password });

  if (error) throw error;

  res.status(201).json({
    success: true,
    message: 'Registro exitoso. Revisa tu email para confirmar tu cuenta.',
    data: {
      id:    data.user?.id,
      email: data.user?.email
    }
  });
};

export const login = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) throw error;

  res.json({
    success: true,
    message: 'Login exitoso',
    token:      data.session?.access_token,
    expires_in: data.session?.expires_in
  });
};

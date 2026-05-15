import swaggerJsdoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'API Tasks - Express 5 + Supabase',
      version: '1.0.0',
      description: 'Documentación de la API REST para gestión de tareas',
    },
    servers: [
      {
        url: 'http://localhost:3000/api/v1',
        description: 'Servidor local',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        Task: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'uuid-1' },
            title: { type: 'string', example: 'Estudiar Express 5' },
            description: { type: 'string', nullable: true, example: 'Repasar rutas y middlewares' },
            completed: { type: 'boolean', example: false },
            priority: {
              type: 'string',
              enum: ['low', 'medium', 'high'],
              example: 'medium',
            },
            user_id: { type: 'string', example: 'user-1' },
            created_at: { type: 'string', example: '2026-05-15T10:00:00.000Z' },
            updated_at: { type: 'string', example: '2026-05-15T10:00:00.000Z' },
          },
        },
        CreateTaskDTO: {
          type: 'object',
          required: ['title'],
          properties: {
            title: { type: 'string', example: 'Nueva tarea' },
            description: { type: 'string', example: 'Descripción opcional' },
            priority: {
              type: 'string',
              enum: ['low', 'medium', 'high'],
              example: 'medium',
            },
          },
        },
        UpdateTaskDTO: {
          type: 'object',
          properties: {
            title: { type: 'string', example: 'Tarea actualizada' },
            description: { type: 'string', example: 'Nueva descripción' },
            priority: {
              type: 'string',
              enum: ['low', 'medium', 'high'],
              example: 'high',
            },
            completed: { type: 'boolean', example: true },
          },
        },
        AuthDTO: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', example: 'test@test.com' },
            password: { type: 'string', example: '123456' },
          },
        },
      },
    },
    paths: {
      '/auth/register': {
        post: {
          tags: ['Auth'],
          summary: 'Registrar usuario',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AuthDTO' },
              },
            },
          },
          responses: {
            201: { description: 'Usuario registrado' },
            400: { description: 'Error de validación o registro' },
          },
        },
      },
      '/auth/login': {
        post: {
          tags: ['Auth'],
          summary: 'Iniciar sesión',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AuthDTO' },
              },
            },
          },
          responses: {
            200: { description: 'Login correcto, retorna JWT' },
            401: { description: 'Credenciales inválidas' },
          },
        },
      },
      '/tasks': {
        get: {
          tags: ['Tasks'],
          summary: 'Listar tareas del usuario',
          security: [{ bearerAuth: [] }],
          responses: {
            200: { description: 'Lista de tareas' },
            401: { description: 'Token requerido o inválido' },
          },
        },
        post: {
          tags: ['Tasks'],
          summary: 'Crear tarea',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/CreateTaskDTO' },
              },
            },
          },
          responses: {
            201: { description: 'Tarea creada' },
            400: { description: 'Body inválido' },
            401: { description: 'Token requerido o inválido' },
          },
        },
      },
      '/tasks/{id}': {
        get: {
          tags: ['Tasks'],
          summary: 'Obtener tarea por ID',
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: { type: 'string' },
            },
          ],
          responses: {
            200: { description: 'Tarea encontrada' },
            404: { description: 'Tarea no encontrada' },
          },
        },
        patch: {
          tags: ['Tasks'],
          summary: 'Actualizar tarea',
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: { type: 'string' },
            },
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/UpdateTaskDTO' },
              },
            },
          },
          responses: {
            200: { description: 'Tarea actualizada' },
            404: { description: 'Tarea no encontrada' },
          },
        },
        delete: {
          tags: ['Tasks'],
          summary: 'Eliminar tarea',
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: { type: 'string' },
            },
          ],
          responses: {
            204: { description: 'Tarea eliminada' },
            404: { description: 'Tarea no encontrada' },
          },
        },
      },
    },
  },
  apis: [],
});
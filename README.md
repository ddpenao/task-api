# API Tasks - Express 5 + TypeScript + Supabase

API REST para gestión de tareas construida con Express.js 5, TypeScript y Supabase.

Incluye autenticación con Supabase Auth, rutas protegidas con JWT, validación con Zod, rate limiting, manejo global de errores y documentación con Swagger.

## Tecnologías usadas

- Node.js
- Express.js 5
- TypeScript
- Supabase
- Supabase Auth
- PostgreSQL
- Zod
- Helmet
- CORS
- Express Rate Limit
- Swagger UI

## Requisitos previos

Antes de ejecutar el proyecto necesitas tener instalado:

- Node.js
- npm
- Una cuenta en Supabase

Puedes verificar Node y npm con:

```bash
node -v
npm -v
```

## Instalación

Clona o descarga el proyecto.

Entra a la carpeta del proyecto:

```bash
cd api-tasks
```

Instala todas las dependencias:

```bash
npm install
```

Este comando instala todas las dependencias necesarias del proyecto, incluyendo Express, Supabase, Zod, Swagger, TypeScript y las dependencias de desarrollo.

## Variables de entorno

Crea un archivo `.env` en la raíz del proyecto.

Ejemplo:

```env
NODE_ENV=development
PORT=3000

SUPABASE_URL=https://xxxxxxxxxxxxxxxx.supabase.co
SUPABASE_ANON_KEY=tu_anon_key
SUPABASE_SERVICE_KEY=tu_service_role_key

ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

Importante: el archivo `.env` no debe subirse a GitHub. Usa `.env.example` como referencia para saber qué variables necesita el proyecto.

## Configuración de Supabase

Entra a tu proyecto de Supabase y abre el SQL Editor.

Ejecuta este SQL para crear la tabla `tasks`:

```sql
CREATE TABLE tasks (
  id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT         NOT NULL,
  description TEXT,
  completed   BOOLEAN      DEFAULT FALSE,
  priority    TEXT         CHECK(priority IN ('low', 'medium', 'high')) DEFAULT 'medium',
  user_id     UUID         REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ  DEFAULT now(),
  updated_at  TIMESTAMPTZ  DEFAULT now()
);

CREATE INDEX idx_tasks_user_id ON tasks(user_id);

ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own tasks" ON tasks
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tasks_updated_at
  BEFORE UPDATE ON tasks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
```

## Ejecutar el proyecto

Inicia el servidor con:

```bash
npm run dev
```

El servidor queda disponible en:

```txt
http://localhost:3000
```

La documentación Swagger queda disponible en:

```txt
http://localhost:3000/Doc
```

Health check:

```txt
http://localhost:3000/health
```

## Endpoints principales

Base URL:

```txt
http://localhost:3000/api/v1
```

| Método | Ruta | Descripción | Auth |
|---|---|---|---|
| POST | `/auth/register` | Registrar usuario | No |
| POST | `/auth/login` | Iniciar sesión y obtener token JWT | No |
| GET | `/tasks` | Listar tareas del usuario | Sí |
| GET | `/tasks/:id` | Obtener una tarea por ID | Sí |
| POST | `/tasks` | Crear una tarea | Sí |
| PATCH | `/tasks/:id` | Actualizar una tarea | Sí |
| DELETE | `/tasks/:id` | Eliminar una tarea | Sí |
| GET | `/health` | Verificar estado del servidor | No |
| GET | `/Doc` | Documentación Swagger | No |

## Cómo probar la API en Swagger

1. Ejecuta el proyecto:

```bash
npm run dev
```

2. Abre:

```txt
http://localhost:3000/Doc
```

3. Usa `/auth/register` para crear un usuario.

4. Usa `/auth/login` para iniciar sesión.

5. Copia el token recibido.

6. En Swagger, presiona el botón `Authorize`.

7. Escribe el token con este formato:

```txt
Bearer TU_TOKEN
```

8. Ahora puedes probar las rutas protegidas de `/tasks`.

## Ejemplo para crear una tarea

```json
{
  "title": "Estudiar Express 5",
  "description": "Probar rutas, middleware y Swagger",
  "priority": "medium"
}
```

## Ejemplo para actualizar una tarea

```json
{
  "completed": true
}
```

También puedes actualizar otros campos:

```json
{
  "title": "Tarea actualizada",
  "description": "Nueva descripción",
  "priority": "high",
  "completed": true
}
```

## Estructura principal

```txt
api-tasks/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── schemas/
│   ├── services/
│   ├── types/
│   ├── app.ts
│   └── server.ts
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Archivos que no se deben subir

Asegúrate de no subir a GitHub:

```txt
.env
node_modules/
dist/
coverage/
```

Estos archivos o carpetas deben estar dentro de `.gitignore`.

## Archivos importantes que sí se deben subir

```txt
src/
.env.example
.gitignore
package.json
package-lock.json
tsconfig.json
README.md
```

## Notas importantes

- Ejecutar `npm install` después de descargar el proyecto.
- Crear el archivo `.env` antes de iniciar el servidor.
- Ejecutar el SQL en Supabase antes de probar las rutas de tareas.
- Las rutas de tareas requieren token JWT.
- La documentación Swagger está disponible en `/Doc`.
- Para iniciar el proyecto usa `npm run dev`.

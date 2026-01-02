# Task Manager API - Fase 1

API REST simple para gestión de tareas, construida con Node.js y Express.

## 🚀 Instalación

1. Clona o descarga el proyecto
2. Instala las dependencias:
```bash
npm install
```

## ▶️ Ejecución

### Modo normal:
```bash
npm start
```

### Modo desarrollo (con nodemon):
```bash
npm run dev
```

El servidor estará disponible en: `http://localhost:3000`

## 📡 Endpoints disponibles

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/tasks` | Obtener todas las tareas |
| GET | `/tasks/:id` | Obtener una tarea específica |
| POST | `/tasks` | Crear nueva tarea |
| PUT | `/tasks/:id` | Actualizar tarea completa |
| PATCH | `/tasks/:id` | Actualizar tarea parcialmente |
| DELETE | `/tasks/:id` | Eliminar tarea |

## 📝 Ejemplos de uso

### Crear una tarea:
```bash
POST http://localhost:3000/tasks
Content-Type: application/json

{
  "title": "Aprender Node.js",
  "description": "Completar el curso de Node.js"
}
```

### Marcar como completada:
```bash
PATCH http://localhost:3000/tasks/1
Content-Type: application/json

{
  "completed": true
}
```

## 🛠️ Tecnologías

- Node.js
- Express.js

## 📌 Próximas fases

- [ ] Fase 2: Integración con base de datos
- [ ] Fase 3: Sistema de autenticación
- [ ] Fase 4: Funcionalidades avanzadas
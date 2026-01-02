// server.js
const express = require('express');
const app = express();
const PORT = 3000;


// Middleware para parsear JSON
app.use(express.json());

// Middleware CORS - Permitir peticiones desde cualquier origen
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  // Manejar preflight requests
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  
  next();
});

// Base de datos temporal en memoria
let tasks = [
  {
    id: 1,
    title: 'Aprender Node.js',
    description: 'Completar tutorial de Node.js básico',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Crear API REST',
    description: 'Desarrollar mi primera API con Express',
    completed: false,
    createdAt: new Date().toISOString()
  }
];

// Contador para IDs únicos
let nextId = 3;

// RUTAS

// GET /tasks - Obtener todas las tareas
app.get('/tasks', (req, res) => {
  res.json({
    success: true,
    count: tasks.length,
    data: tasks
  });
});

// GET /tasks/:id - Obtener una tarea específica
app.get('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(t => t.id === taskId);
  
  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Tarea no encontrada'
    });
  }
  
  res.json({
    success: true,
    data: task
  });
});

// POST /tasks - Crear nueva tarea
app.post('/tasks', (req, res) => {
  const { title, description } = req.body;
  
  // Validación básica
  if (!title || title.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'El título es requerido'
    });
  }
  
  const newTask = {
    id: nextId++,
    title: title.trim(),
    description: description ? description.trim() : '',
    completed: false,
    createdAt: new Date().toISOString()
  };
  
  tasks.push(newTask);
  
  res.status(201).json({
    success: true,
    message: 'Tarea creada exitosamente',
    data: newTask
  });
});

// PUT /tasks/:id - Actualizar tarea completa
app.put('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const { title, description, completed } = req.body;
  
  const taskIndex = tasks.findIndex(t => t.id === taskId);
  
  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Tarea no encontrada'
    });
  }
  
  // Validación
  if (!title || title.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'El título es requerido'
    });
  }
  
  // Actualizar la tarea
  tasks[taskIndex] = {
    ...tasks[taskIndex],
    title: title.trim(),
    description: description ? description.trim() : '',
    completed: completed !== undefined ? completed : tasks[taskIndex].completed,
    updatedAt: new Date().toISOString()
  };
  
  res.json({
    success: true,
    message: 'Tarea actualizada exitosamente',
    data: tasks[taskIndex]
  });
});

// PATCH /tasks/:id - Actualizar parcialmente (ej: marcar como completada)
app.patch('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const updates = req.body;
  
  const taskIndex = tasks.findIndex(t => t.id === taskId);
  
  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Tarea no encontrada'
    });
  }
  
  // Actualizar solo los campos enviados
  tasks[taskIndex] = {
    ...tasks[taskIndex],
    ...updates,
    id: tasks[taskIndex].id, // Proteger el ID de cambios
    createdAt: tasks[taskIndex].createdAt, // Proteger fecha de creación
    updatedAt: new Date().toISOString()
  };
  
  res.json({
    success: true,
    message: 'Tarea actualizada exitosamente',
    data: tasks[taskIndex]
  });
});

// DELETE /tasks/:id - Eliminar tarea
app.delete('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === taskId);
  
  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Tarea no encontrada'
    });
  }
  
  const deletedTask = tasks.splice(taskIndex, 1)[0];
  
  res.json({
    success: true,
    message: 'Tarea eliminada exitosamente',
    data: deletedTask
  });
});

// Ruta de inicio
app.get('/', (req, res) => {
  res.json({
    message: '¡Bienvenido a Task Manager API!',
    version: '1.0.0',
    endpoints: {
      'GET /tasks': 'Obtener todas las tareas',
      'GET /tasks/:id': 'Obtener una tarea específica',
      'POST /tasks': 'Crear nueva tarea',
      'PUT /tasks/:id': 'Actualizar tarea completa',
      'PATCH /tasks/:id': 'Actualizar tarea parcialmente',
      'DELETE /tasks/:id': 'Eliminar tarea'
    }
  });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});


// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📝 Prueba la API en http://localhost:${PORT}/tasks`);
});
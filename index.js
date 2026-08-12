const express = require('express');

const app = express();
const PORT = 5057;

// Middleware para recibir datos JSON en req.body
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
  res.send('Hola Mundo PCJIC');
});

// Respuesta en formato JSON
app.get('/json', (req, res) => {
  res.json({
    mensaje: 'Hola Mundo PCJIC',
    servidor: 'ExpressJS',
    puerto: PORT
  });
});

// Ejemplo solicitado en la guía: información del estudiante
app.get('/estudiante', (req, res) => {
  res.json({
    nombre: 'Juan José',
    apellido: 'Zapata',
    edad: 16,
    institucion: 'Institución Educativa Félix de Bedout Moreno'
  });
});

// req.params: /user/mediatecnica
app.get('/user/:name', (req, res) => {
  res.send(`Usuario: ${req.params.name}`);
});

// req.query: /buscar?nombre=Juan&curso=11.1
app.get('/buscar', (req, res) => {
  res.json({
    nombre: req.query.nombre || null,
    curso: req.query.curso || null
  });
});

// req.body: recibe datos enviados en JSON
app.post('/datos', (req, res) => {
  res.json({
    mensaje: 'Datos recibidos correctamente',
    datos: req.body
  });
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});

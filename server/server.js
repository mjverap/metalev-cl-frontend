// server.js (en la carpeta neonpulse-mock-api)
import express from 'express';
import cors from 'cors';
import { metalEventsData } from './data.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Endpoint OK
app.get('/api/v1/events', (req, res) => {
  console.info('GET /api/v1/events');
  res.json(metalEventsData);
});

// Endpoint Error (para la prueba en vivo)
app.get('/api/v1/events-error', (req, res) => {
  console.info('GET /api/v1/events-error');
  res.status(500).json({ error: 'Error de servidor simulado' });
});

app.listen(PORT, () => console.log(`🚀 Mock API corriendo en http://localhost:${PORT}`));

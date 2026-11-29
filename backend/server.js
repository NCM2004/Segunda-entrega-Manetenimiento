import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import fs from 'node:fs';
import YAML from 'yaml';

const app = express();
const port = process.env.PORT || 4000;
app.use(cors());
app.use(express.json());
let nextId = 4;
let requests = [
  { id: 1, title: 'Filtración en el aula 204', description: 'Se observa humedad junto a la ventana.', location: 'Bloque A · Aula 204', category: 'Plomería', priority: 'Alta', status: 'Pendiente', createdAt: '2026-11-27' },
  { id: 2, title: 'Proyector no enciende', description: 'El equipo no responde al control remoto.', location: 'Bloque B · Sala 12', category: 'Electricidad', priority: 'Media', status: 'En proceso', createdAt: '2026-11-26' },
  { id: 3, title: 'Ajuste de puerta', description: 'La puerta roza el piso al abrir.', location: 'Biblioteca · Entrada', category: 'Carpintería', priority: 'Baja', status: 'Resuelta', createdAt: '2026-11-24' }
];
const docs = YAML.parse(fs.readFileSync(new URL('./openapi.yaml', import.meta.url), 'utf8'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(docs));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'mantenimiento-api' }));
app.get('/api/requests', (req, res) => {
  const { status, q } = req.query;
  const result = requests.filter(item => (!status || status === 'Todas' || item.status === status) && (!q || `${item.title} ${item.location} ${item.category}`.toLowerCase().includes(String(q).toLowerCase())));
  res.json(result);
});
app.post('/api/requests', (req, res) => {
  const { title, description, location, category, priority = 'Media' } = req.body;
  if (![title, description, location, category].every(value => typeof value === 'string' && value.trim())) return res.status(400).json({ message: 'Completa los campos obligatorios.' });
  const item = { id: nextId++, title: title.trim(), description: description.trim(), location: location.trim(), category, priority, status: 'Pendiente', createdAt: new Date().toISOString().slice(0, 10) };
  requests = [item, ...requests];
  res.status(201).json(item);
});
app.patch('/api/requests/:id/status', (req, res) => {
  const item = requests.find(record => record.id === Number(req.params.id));
  const valid = ['Pendiente', 'En proceso', 'Resuelta'];
  if (!item) return res.status(404).json({ message: 'No se encontró la solicitud.' });
  if (!valid.includes(req.body.status)) return res.status(400).json({ message: 'Estado no válido.' });
  item.status = req.body.status;
  res.json(item);
});
app.use((err, _req, res, _next) => { console.error(err); res.status(500).json({ message: 'Ocurrió un error interno.' }); });
app.listen(port, () => console.log(`API disponible en http://localhost:${port}`));

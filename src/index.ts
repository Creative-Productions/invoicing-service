import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { errorMiddleware } from './middleware/error.middleware';
import { loggingMiddleware } from './middleware/logging.middleware';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(loggingMiddleware);

app.get('/', (req, res) => {
  res.json({ service: 'invoicing-service', version: '1.0.0', status: 'running' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'invoicing-service' });
});

// TODO: Rutas de facturación, validación fiscal Honduras, generación PDFs

app.use(errorMiddleware);

const PORT = process.env.PORT || 3012;
app.listen(PORT, () => console.log(`Invoicing Service en puerto ${PORT}`));

export default app;

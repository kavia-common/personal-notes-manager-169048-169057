const cors = require('cors');
const express = require('express');
const morgan = require('morgan');
const routes = require('./routes');
const notesRoutes = require('./routes/notes');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('../swagger');
const notesService = require('./services/notes');
const { isHealthy } = require('./db/client');

// Initialize express app
const app = express();

// Ocean Professional: clean, modern middleware setup
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(morgan('dev'));
app.set('trust proxy', true);
app.use('/docs', swaggerUi.serve, (req, res, next) => {
  const host = req.get('host');           // may or may not include port
  let protocol = req.protocol;          // http or https

  const actualPort = req.socket.localPort;
  const hasPort = host.includes(':');
  
  const needsPort =
    !hasPort &&
    ((protocol === 'http' && actualPort !== 80) ||
     (protocol === 'https' && actualPort !== 443));
  const fullHost = needsPort ? `${host}:${actualPort}` : host;
  protocol = req.secure ? 'https' : protocol;

  const dynamicSpec = {
    ...swaggerSpec,
    servers: [
      {
        url: `${protocol}://${fullHost}`,
      },
    ],
  };
  swaggerUi.setup(dynamicSpec)(req, res, next);
});

// Parse JSON request body
app.use(express.json());

// Health root route
app.use('/', routes);

// Notes API routes under /api/notes
app.use('/api/notes', notesRoutes);

// Database and service initialization status endpoint
app.get('/health/db', async (req, res) => {
  const healthy = await isHealthy();
  res.status(healthy ? 200 : 500).json({
    status: healthy ? 'ok' : 'error',
    message: healthy ? 'Database connection is healthy' : 'Database connection failed',
    timestamp: new Date().toISOString(),
  });
});

// Error handling middleware with graceful messages
app.use((err, req, res, next) => {
  // Use provided status or default to 500
  const status = err.status || 500;
  const response = {
    status: 'error',
    message: err.message || 'Internal Server Error',
  };
  if (process.env.NODE_ENV !== 'production') {
    response.stack = err.stack;
  }
  console.error(err);
  res.status(status).json(response);
});

// Initialize services (like migrations). Do not await to avoid blocking app import, but log errors.
notesService.init().catch((e) => {
  console.error('[Init] Notes service initialization failed:', e.message);
});

module.exports = app;

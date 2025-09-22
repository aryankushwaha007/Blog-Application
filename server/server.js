import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import connectDatabase from './config/database.js';
import Blog from './models/Blog.js';
import authRoutes from './routes/auth.js';
import blogRoutes from './routes/blogs.js';
import userRoutes from './routes/users.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

// Start server after DB connects and indexes are synced
const start = async () => {
  await connectDatabase();
  try {
    // Ensure indexes reflect current schema (drops old/invalid ones)
    await Blog.syncIndexes();
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Index sync failed:', e.message);
  }

  // Routes
  app.get('/api/health', (req, res) => {
    res.json({ ok: true, status: 'healthy' });
  });
  app.use('/api/auth', authRoutes);
  app.use('/api/blogs', blogRoutes);
  app.use('/api/users', userRoutes);

  // Error handling
  app.use(notFoundHandler);
  app.use(errorHandler);

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

start();



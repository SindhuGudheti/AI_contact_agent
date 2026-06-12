import express from 'express';
import cors from 'cors';
import { chatRoutes } from './presentation/routes/chat.routes';

const app = express();

// Enable Cross-Origin Resource Sharing for our React front-end development port
app.use(cors({
  origin: '*', // In production enterprise code, replace with your strict client domain URL
  methods: ['GET', 'POST']
}));

// Express built-in middleware body parser 
app.use(express.json());

// Bind domain business feature routes
app.use('/api/chat', chatRoutes);

export default app;
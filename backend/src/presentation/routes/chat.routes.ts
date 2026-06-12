import { Router } from 'express';
import { ChatController } from '../controllers/chat.controller.js';
import { OpenAiAgent } from '../../infrastructure/ai/openai.agent.js';
import { BayPublicService } from '../../infrastructure/api/bay-public.service.js';

const router = Router();

// Inject dependencies cleanly through constructors
const contactService = new BayPublicService();
const aiAgent = new OpenAiAgent(contactService);
const chatController = new ChatController(aiAgent);

// Express route handling POST requests
router.post('/message', chatController.handleMessage);

export const chatRoutes = router;
import { Request, Response } from 'express';
import { IAiAgent } from '../../core/interfaces/ai-agent.interface.js';

export class ChatController {
  private aiAgent: IAiAgent;

  constructor(aiAgent: IAiAgent) {
    this.aiAgent = aiAgent;
  }

  public handleMessage = async (req: Request, res: Response): Promise<void> => {
    try {
      const { message, history } = req.body;

      // Basic incoming validation guard rails
      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: "Missing or invalid 'message' property in request body." });
        return;
      }

      const chatHistory = Array.isArray(history) ? history : [];

      console.log(`✉️ Processing user message: "${message}"`);
      
      // Execute the decoupled AI Agent routing loop
      const agentResult = await this.aiAgent.processChatMessage(message, chatHistory);

      res.status(200).json(agentResult);
    } catch (error: any) {
      console.error('💥 Presentation Layer Controller Error:', error);
      res.status(500).json({ error: 'Internal server error processing agent conversation loop.' });
    }
  };
}
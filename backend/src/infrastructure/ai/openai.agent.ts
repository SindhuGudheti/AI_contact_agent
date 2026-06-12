import OpenAI from 'openai';
import { ENV } from '../../config/environment.js';
import { IAiAgent, AgentResponse } from '../../core/interfaces/ai-agent.interface.js';
import { IContactService } from '../../core/interfaces/contact-service.interface.js';
import { createContactSchema } from './schemas/create-contact.schema.js';

export class OpenAiAgent implements IAiAgent {
  private openai: OpenAI;
  private contactService: IContactService;

  constructor(contactService: IContactService) {
    // Reconfigure the client to route through OpenRouter safely
    this.openai = new OpenAI({
      baseURL: 'https://openrouter.ai/api/v1',
      apiKey: ENV.OPENAI_API_KEY,
      defaultHeaders: {
        'HTTP-Referer': 'http://localhost:5002', // Mandatory for OpenRouter rankings
        'X-Title': 'CRM AI Agent Assessment',
      }
    });
    this.contactService = contactService;
  }

  async processChatMessage(userMessage: string, chatHistory: any[]): Promise<AgentResponse> {
    try {
      const systemContext = {
        role: 'system' as const,
        content: `You are an elite CRM database assistant. Your core duty is to help users manage contacts. 
If a user intent implies adding a person, extract the required fields and trigger the 'create_contact' tool.
If required fields like first or last name are ambiguous or entirely missing, do not call the tool—instead, ask the user clear clarifying questions to collect the details.`
      };

      const formattedMessages = [
        systemContext,
        ...chatHistory,
        { role: 'user' as const, content: userMessage }
      ];

      console.log('🤖 Routing conversation loop to OpenRouter endpoint...');

      // Call an OpenRouter supported model (e.g., openai/gpt-4o or anthropic/claude-3.5-sonnet)
      const response = await this.openai.chat.completions.create({
        model: 'deepseek/deepseek-chat-v3-0324', 
        messages: formattedMessages,
        tools: [createContactSchema],
        tool_choice: 'auto'
      });

      const choice = response.choices[0].message;

      // Check if the model triggered a tool call
      if (choice.tool_calls && choice.tool_calls.length > 0) {
        const toolCall = choice.tool_calls[0];
        
        if (toolCall.function.name === 'create_contact') {
          const extractedArguments = JSON.parse(toolCall.function.arguments);
          console.log('🎯 OpenRouter Tool Triggered with arguments:', extractedArguments);

          // Invoke our service adapter to pass the extracted schema directly to the CRM endpoint
          const apiResult = await this.contactService.createContact(extractedArguments);

          if (apiResult.success) {
            return {
              message: `✅ Contact created successfully for **${extractedArguments.firstName} ${extractedArguments.lastName}**!`,
              toolCalled: true,
              extractedData: extractedArguments
            };
          } else {
            return {
              message: `⚠️ API execution failed. Error detail: ${apiResult.error}`,
              toolCalled: true
            };
          }
        }
      }

      return {
        message: choice.content || "I'm here to help you manage your contacts. Just tell me what you need.",
        toolCalled: false
      };

    } catch (error: any) {
      console.error('💥 OpenRouter Core Agent Error:', error);
      return {
        message: `An unexpected system agent error occurred: ${error.message}`,
        toolCalled: false
      };
    }
  }
}
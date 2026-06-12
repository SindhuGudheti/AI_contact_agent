export interface AgentResponse {
  message: string;             // The natural language response to show the user
  toolCalled: boolean;         // Did the AI decide to trigger an action?
  extractedData?: any;         // The structured payload extracted by the AI
}

export interface IAiAgent {
  processChatMessage(userMessage: string, chatHistory: any[]): Promise<AgentResponse>;
}
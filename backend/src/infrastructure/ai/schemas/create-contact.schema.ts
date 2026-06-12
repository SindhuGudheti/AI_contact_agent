import { ChatCompletionTool } from 'openai/resources/index';

export const createContactSchema: ChatCompletionTool = {
  type: 'function',
  function: {
    name: 'create_contact',
    description: 'Extracts contact information from natural language text to create a new CRM entry.',
    parameters: {
      type: 'object',
      properties: {
        firstName: {
          type: 'string',
          description: "The first name of the person. If only a full name is provided, extract the first part."
        },
        lastName: {
          type: 'string',
          description: "The last name/surname of the person. If not explicitly found but a full name is present, parse it accordingly."
        },
        title: {
          type: 'string',
          description: 'Salutation or professional title (e.g., Mr, Ms, Dr).'
        },
        companyName: {
          type: 'string',
          description: 'The name of the company or organization they work for.'
        },
        email: {
          type: 'object',
          description: 'Email communication object container.',
          properties: {
            primary: {
              type: 'string',
              format: 'email',
              description: 'Primary email address.'
            }
          },
          required: ['primary']
        },
        phone: {
          type: 'object',
          description: 'Phone number object container.',
          properties: {
            primary: {
              type: 'string',
              description: 'Primary phone number (e.g., +1-555-123-4567).'
            },
            secondary: {
              type: 'string',
              description: 'Secondary or alternate phone number.'
            }
          },
          required: ['primary']
        },
        address: {
          type: 'object',
          properties: {
            city: { type: 'string' },
            stateProvince: { type: 'string', description: 'State or Province code/name (e.g., CA).' },
            postalCode: { type: 'string' },
            countryCode: { type: 'string', description: 'ISO 2-letter country code (e.g., US, IN).' }
          }
        }
      },
      required: ['firstName', 'lastName']
    }
  }
};
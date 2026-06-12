import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
  PORT: process.env.PORT || '5000',
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || '',
  BAY_API_TOKEN: process.env.BAY_API_TOKEN || '',
};

// Validate critical parameters on startup
if (!ENV.OPENAI_API_KEY) {
  throw new Error('FATAL: OPENAI_API_KEY is missing in your .env file.');
}

if (!ENV.BAY_API_TOKEN) {
  throw new Error('FATAL: BAY_API_TOKEN is missing in your .env file.');
}
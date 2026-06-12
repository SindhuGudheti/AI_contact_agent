import app from './app';
import { ENV } from './config/environment.js';

const serverPort = ENV.PORT;

const bootstrap = () => {
  try {
    app.listen(serverPort, () => {
      console.log(`===================================================`);
      console.log(`🚀 AI AGENT BACKEND ONLINE: http://localhost:${serverPort}`);
      console.log(`🛡️ Clean Architecture Environment verified successfully.`);
      console.log(`===================================================`);
    });
  } catch (error) {
    console.error('🚨 Failed to safely bootstrap network listener:', error);
    process.exit(1);
  }
};

bootstrap();
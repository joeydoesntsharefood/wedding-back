import Fastify, { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';

export const buildApp = (opts = {}) => {
  const loggerConfig = process.env.NODE_ENV === 'development' 
    ? {
        level: 'info' as const,
        transport: {
          target: 'pino-pretty'
        }
      }
    : {
        level: 'info' as const
      };

  const app = Fastify({
    logger: loggerConfig,
    ...opts
  });

  app.register(helmet);

  app.register(cors, {
    origin: true
  });

  app.get('/health', async (request, reply) => {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    };
  });

  return app;
};

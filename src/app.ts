import fastifyPlugin from 'fastify-plugin';
import cors from '@fastify/cors';
import type { FastifyInstance, FastifyPluginOptions } from 'fastify';
import apiRoutes from './routes/api/apiRoutes';

async function app(fastify: FastifyInstance, _options: FastifyPluginOptions) {
  await fastify.register(cors);
  await fastify.register(apiRoutes, { prefix: '/api' });
}

export default fastifyPlugin(app);
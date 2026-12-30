import fastifyPlugin from 'fastify-plugin';
import cors from '@fastify/cors';
import type { FastifyInstance, FastifyPluginOptions } from 'fastify';
import apiRoutes from './routes/api/apiRoutes';
import repositoryPlugin from './repository/repositoryPlugin';
import servicePlugin from './services/servicePlugin';

async function app(fastify: FastifyInstance, _options: FastifyPluginOptions) {
  await fastify.register(cors);
  await fastify.register(repositoryPlugin);
  await fastify.register(servicePlugin);
  await fastify.register(apiRoutes, { prefix: '/api' });
}

export default fastifyPlugin(app);
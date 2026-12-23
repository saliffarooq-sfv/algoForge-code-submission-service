import type { FastifyInstance, FastifyPluginOptions } from 'fastify';
import v1Routes from './v1/v1Routes';

async function apiRoutes(fastify: FastifyInstance, _options: FastifyPluginOptions) {
  await fastify.register(v1Routes, { prefix: '/v1' });
}

export default apiRoutes;

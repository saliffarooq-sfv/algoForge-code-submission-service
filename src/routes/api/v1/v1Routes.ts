import type { FastifyInstance, FastifyPluginOptions } from 'fastify';
import testRoute from '../../testRoute';

async function v1Routes(fastify: FastifyInstance, _options: FastifyPluginOptions) {
  await fastify.register(testRoute, { prefix: '/test' });
}

export default v1Routes;

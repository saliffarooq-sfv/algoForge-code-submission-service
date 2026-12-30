import type { FastifyInstance, FastifyPluginOptions } from 'fastify';
import submissonRoutes from '../../submissionRoutes';


async function v1Routes(fastify: FastifyInstance, _options: FastifyPluginOptions) {
  await fastify.register(submissonRoutes, { prefix: '/submission' });
}

export default v1Routes;

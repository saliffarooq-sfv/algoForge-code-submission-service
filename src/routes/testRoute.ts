import type { FastifyInstance, FastifyPluginOptions } from 'fastify';
import pingRequest from '../controllers/testCotroller';

async function testRoute(fastify: FastifyInstance, _options: FastifyPluginOptions) {
    fastify.get('/ping', pingRequest)
}

export default testRoute;



import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import { getSubmission, listSubmissions, submitProblem } from "../controllers/submissionCotroller";


async function submissonRoutes(fastify: FastifyInstance, _options: FastifyPluginOptions) {
    fastify.post('/', submitProblem);
    fastify.get('/', listSubmissions);
    fastify.get('/:id', getSubmission);
}


export default submissonRoutes;
import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import { submitProblem } from "../controllers/submissionCotroller";


async function submissonRoutes(fastify: FastifyInstance, _options: FastifyPluginOptions) {
    fastify.post('/', submitProblem)
}


export default submissonRoutes;
import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import fastifyPlugin from "fastify-plugin";
import SubmissionService from "./submissionService";

declare module "fastify" {
    interface FastifyInstance {
        submissionService: SubmissionService;
    }
}

async function servicePlugin(fastify: FastifyInstance, _options: FastifyPluginOptions) {
    fastify.decorate("submissionService", new SubmissionService(fastify.submissionRepository));
}

export default fastifyPlugin(servicePlugin);
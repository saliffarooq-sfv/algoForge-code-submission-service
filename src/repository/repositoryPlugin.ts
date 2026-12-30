import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import fastifyPlugin from "fastify-plugin";
import SubmissionRepo from "./submissonRepository";

declare module "fastify" {
    interface FastifyInstance {
        submissionRepository: SubmissionRepo;
    }
}

async function repositoryPlugin(fastify: FastifyInstance, _options: FastifyPluginOptions) {
    fastify.decorate("submissionRepository", new SubmissionRepo());
}

export default fastifyPlugin(repositoryPlugin);
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { createSubmissionSchema } from "../validators/submissionValidator";


function pingRequest(_request: FastifyRequest, reply: FastifyReply) {
    return reply.send({ message: 'pong' });
}

async function submitProblem(this: FastifyInstance, request: FastifyRequest, reply: FastifyReply) {
    const parsed = createSubmissionSchema.safeParse(request.body);
    if (!parsed.success) {
        return reply.status(400).send({
            error: 'Validation failed',
            details: parsed.error.flatten().fieldErrors,
        });
    }

    const response = await this.submissionService.addSubmission(parsed.data);
    return reply.status(201).send({
        error: {},
        success: true,
        message: 'Submission created successfully',
        data: response,
    });
}

export { submitProblem, pingRequest };
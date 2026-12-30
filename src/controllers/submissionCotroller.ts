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

async function getSubmission(
    this: FastifyInstance,
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
) {
    const submission = await this.submissionService.getSubmissionById(request.params.id);
    if (!submission) {
        return reply.status(404).send({
            error: { message: 'Submission not found' },
            success: false,
            message: 'Submission not found',
            data: null,
        });
    }
    return reply.status(200).send({
        error: {},
        success: true,
        message: 'Submission fetched successfully',
        data: submission,
    });
}

async function listSubmissions(
    this: FastifyInstance,
    request: FastifyRequest<{ Querystring: { problemId?: string } }>,
    reply: FastifyReply
) {
    const { problemId } = request.query;
    if (!problemId) {
        return reply.status(400).send({
            error: { message: 'problemId query param is required' },
            success: false,
            message: 'problemId query param is required',
            data: [],
        });
    }
    const list = await this.submissionService.getSubmissionsByProblem(problemId);
    return reply.status(200).send({
        error: {},
        success: true,
        message: 'Submissions fetched successfully',
        data: list,
    });
}

export { submitProblem, getSubmission, listSubmissions, pingRequest };
import submissionProducer from "../producers/submissonQueueProducer";
import type SubmissonRepo from "../repository/submissonRepository";
import type { CreateSubmissionInput } from "../validators/submissionValidator";

class submissionService {
    constructor(private submissonRepository: SubmissonRepo) { }

    async pingcheck() {
        return "ok";
    }

    async addSubmission(submission: CreateSubmissionInput) {
        const createdSubmission = await this.submissonRepository.createSubmisson(submission);
        if (!submission) {
            throw new Error("Failed to create submission");
        }

        const response = await submissionProducer({
            ...submission,
            submissionId: createdSubmission._id.toString(),
        });
        return { queueResponse: response, submission: createdSubmission };
    }

    async getSubmissionById(id: string) {
        return this.submissonRepository.getSubmissionById(id);
    }

    async getSubmissionsByProblem(problemId: string) {
        return this.submissonRepository.getSubmissionsByProblem(problemId);
    }
}

export default submissionService;
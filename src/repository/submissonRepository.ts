import Submission from "../models/submissionModel";
import type { CreateSubmissionInput } from "../validators/submissionValidator";

class SubmissonRepo {
    private submissionModel: typeof Submission;
    constructor() {
        this.submissionModel = Submission;
    }

    async createSubmisson(submission: CreateSubmissionInput) {
        const response = await this.submissionModel.create(submission)
        return response;
    }

    async getSubmissionById(id: string) {
        return this.submissionModel.findById(id);
    }

    async getSubmissionsByProblem(problemId: string) {
        return this.submissionModel.find({ problemId }).sort({ _id: -1 });
    }
}

export default SubmissonRepo;
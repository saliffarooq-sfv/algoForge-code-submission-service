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


}

export default SubmissonRepo;
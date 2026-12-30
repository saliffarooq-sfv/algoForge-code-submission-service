import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: [true, "user id is required"]
    },
    problemId: {
        type: String,
        required: [true, "problem id is required"]
    },
    code: {
        type: String,
        required: [true, "code is required"]
    },
    language: {
        type: String,
        required: [true, "language is required"]
    },
    status: {
        type: String,
        enum: [
            "pending",
            "processing",
            "completed",
            "failed",
            "tle",
            "mle",
            "runtime_error",
            "wrong_answer",
            "accepted"
        ],
        default: "pending",
        required: true
    }

})
const Submisson = mongoose.model("Submission", submissionSchema);
export default Submisson;
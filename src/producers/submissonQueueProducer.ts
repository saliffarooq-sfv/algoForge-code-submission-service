import { submissionQueue } from "../queues/submissionQueue";

export default async function submissionProducer(payload: Record<string, unknown>) {
    await submissionQueue.add("submission-job", payload);
    console.log("job added to queue");
}
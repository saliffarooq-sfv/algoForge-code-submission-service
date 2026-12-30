import { Queue } from "bullmq";
import redisConnection from "../config/redisConfig";

export const submissionQueue = new Queue("submission-queue", { connection: redisConnection });
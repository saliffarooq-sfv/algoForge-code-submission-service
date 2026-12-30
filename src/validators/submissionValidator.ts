import { z } from "zod";

export const createSubmissionSchema = z.object({
    userId: z.string().trim().min(1, "user id is required"),
    problemId: z.string().trim().min(1, "problem id is required"),
    code: z.string().min(1, "code is required"),
    language: z.string().trim().min(1, "language is required"),
});

export type CreateSubmissionInput = z.infer<typeof createSubmissionSchema>;

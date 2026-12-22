import submissionQueue from "../queues/submissionQueue";
import type { submissionPayload } from "../types/submissionPayload";

export default async function (payload: Record<string, submissionPayload>) {
    await submissionQueue.add("SubmissionJob", payload);
    console.log("job added to the submissionQueue");
}

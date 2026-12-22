import { type Job, Worker } from "bullmq";

import redisConnection from "../config/redisConfig";
import SubmissionJob from "../jobs/submissionJob";

export default function SubmissionWorker(queueName: string) {
    new Worker(
        queueName,
        async (job: Job) => {
            console.log("submission job worker kicking", job);
            if (job.name == "SubmissionJob") {
                const SubmissionJobInstance = new SubmissionJob(job.data);

                SubmissionJobInstance.handle(job);

                return true;
            }
        },
        {
            connection: redisConnection,
        },
    );
}

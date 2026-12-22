import type { Job } from "bullmq";

import runJava from "../containers/runJavaDocker";
import type { IJob } from "../types/bullMqjobDefinition";
import type { submissionPayload } from "../types/submissionPayload";

export default class SubmissionJob implements IJob {
    name: string;
    payload: Record<string, submissionPayload>;
    constructor(payload: Record<string, submissionPayload>) {
        this.payload = payload;
        this.name = this.constructor.name;

    }

    handle = async (job?: Job) => {
        console.log("handler of the job called");
        const key = Object.keys(this.payload)[0];
        if (key) {
            console.log(key, this.payload[key]);
        }
        if (job && key) {
            const submission = this.payload[key];
            if (submission) {
                console.log(submission.language);
                if (submission.language == "java") {
                    const response = await runJava(submission.code, submission.input);
                    console.log("Evaluated response is", response);
                }
            }
        }

    };

    failed = (job?: Job): void => {
        console.log("job failed");
        if (job) {
            console.log(job.id);
        }
    };
}

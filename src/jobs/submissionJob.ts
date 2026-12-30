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
    const raw = this.payload as unknown as Record<string, unknown>;
    const isFlat =
      typeof raw.code === "string" && typeof raw.language === "string";

    const submission = isFlat
      ? (raw as unknown as submissionPayload)
      : this.payload[Object.keys(this.payload)[0] ?? ""];

    if (job && submission) {
      console.log("Evaluating submission:", {
        language: submission.language,
        problemId: submission.problemId,
      });
      const lang = submission.language.toLowerCase();
      if (lang === "java") {
        const response = await runJava(
          submission.code,
          submission.input ?? "",
        );
        console.log("Evaluated response is", response);
        return response;
      }
      console.log(`Language '${submission.language}' is not wired in SubmissionJob yet.`);
    }
  };

  failed = (job?: Job): void => {
    console.log("job failed");
    if (job) {
      console.log(job.id);
    }
  };
}

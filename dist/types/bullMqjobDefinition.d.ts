import type { Job } from "bullmq";
export interface IJob {
    name: string;
    payload?: Record<string, unknown>;
    handle: (job?: Job) => void;
    failed: (job?: Job) => void;
}
//# sourceMappingURL=bullMqjobDefinition.d.ts.map
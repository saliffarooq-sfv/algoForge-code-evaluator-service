import { type Job, Worker } from "bullmq";

import redisConnection from "../config/redisConfig";
import SampleJob from "../jobs/sampleJob";

export default function SampleWorker(queueName: string){
  new Worker (
    queueName,
    async (job:Job) =>{
      if (job.name == "SampleJob") {
        const SampleJobInstance = new SampleJob(job.data);

        SampleJobInstance.handle(job);

        return true;
      }
    },
    {
      connection: redisConnection,
    },
  );
}

import bodyParser from "body-parser";
import express from "express";

import serverAdapter from "./config/bullBoardConfig";
import serverConfig from "./config/serverConfig";
import apirouter from "./routes";
import { SAMPLE_QUEUE, SUBMISSION_QUEUE } from "./utils/constants";
import SampleWorker from "./workers/SampleWorker";
import SubmissionWorker from "./workers/submissionWorker";
const app = express();

console.log(serverConfig);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded());
app.use(bodyParser.text());

app.use("/api", apirouter);
app.use("/ui", serverAdapter.getRouter());

app.listen(serverConfig.PORT, () => {
  console.log(`Server started at Port ${serverConfig.PORT}`);

  SampleWorker(SAMPLE_QUEUE);
  SubmissionWorker(SUBMISSION_QUEUE);
});

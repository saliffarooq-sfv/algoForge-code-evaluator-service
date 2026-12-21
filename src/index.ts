import bodyParser from "body-parser";
import express from "express";

import serverAdapter from "./config/bullBoardConfig";
import serverConfig from "./config/serverConfig";
import { runPython } from "./containers/runPythonDocker";
import apirouter from "./routes";
import SampleWorker from "./workers/SampleWorker";

const app = express();

console.log(serverConfig);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded());
app.use(bodyParser.text());

app.use("/api", apirouter);
app.use("/ui", serverAdapter.getRouter());

app.listen(serverConfig.PORT, () => {
  console.log(`Server started at Port ${serverConfig.PORT}`);

  SampleWorker("sampleQueue");

  runPython("x = input()\nprint(x)", "42");
});

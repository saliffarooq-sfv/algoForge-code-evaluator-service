import bodyParser from "body-parser";
import express from "express";

import serverAdapter from "./config/bullBoardConfig";
import serverConfig from "./config/serverConfig";
import { runJava } from "./containers/runJavaDocker";
import { runPython } from "./containers/runPythonDocker";
import apirouter from "./routes";
import { SAMPLE_QUEUE, SUBMISSION_QUEUE } from "./utils/constants";
import SampleWorker from "./workers/SampleWorker";
import SubmissionWorker from "./workers/submissionWorker";
import SubmissionQueueProducer from "./producers/submissinQueueProducer";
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

  SubmissionQueueProducer({
    "1234": {
      problemId: "1",
      code: "public class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int x = sc.nextInt();\n    System.out.println(\"Java output: \" + x);\n  }\n}",
      language: "java",
      input: "42",
    },
  });

  const javaCode = `import java.util.Scanner;
public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int x = sc.nextInt();
    System.out.println("Java output: " + x);
  }
}`;
  runJava(javaCode, "42");
});

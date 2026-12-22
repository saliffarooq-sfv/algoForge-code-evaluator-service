import { NODE_IMAGE } from "../utils/constants";
import createContainer from "./containerFactory";
import decodeDockerStreamOutput from "./dockerHelper";
import pullDockerImage from "./pullImage";

export async function runJs(code: string, inputTestCases: string = "") {

  const rawBufferLogs: Buffer[] = [];

  console.log("initializing a new js container");
  await pullDockerImage(NODE_IMAGE);
  const runCommand = `echo '${code.replace(/'/g, "'\\''")}' > main.js && echo '${inputTestCases.replace(/'/g, "'\\''")}' | node main.js`;
  console.log(runCommand);

  const jsDockerContainer = await createContainer(NODE_IMAGE, [
    "/bin/sh",
    "-c",
    runCommand,
  ]);
  console.log("container created");
  await jsDockerContainer.start();

  console.log("started the container");

  const loggerStream = await jsDockerContainer.logs({
    stdout: true,
    stderr: true,
    timestamps: false,
    follow: true,
  });

  loggerStream.on("data", (chunk) => {
    rawBufferLogs.push(chunk);
  });

  await new Promise((res) => {
    loggerStream.on("end", () => {
      console.log(rawBufferLogs);
      const completeBuffer = Buffer.concat(rawBufferLogs);
      const decodedStream = decodeDockerStreamOutput(completeBuffer);
      console.log(decodedStream);
      res(decodedStream);
    });
  });

  await jsDockerContainer.remove();

}

export default runJs;

//import docker from "dockerode";
//import { TestCases } from "../types/testCases";
import { JAVA_IMAGE } from "../utils/constants";
import createContainer from "./containerFactory";
import decodeDockerStreamOutput from "./dockerHelper";
import pullDockerImage from "./pullImage";

export async function runJava(code: string, inputTestCases: string = "") {

  const rawBufferLogs: Buffer[] = [];

  console.log("initalizing a new java conatiner");
  await pullDockerImage(JAVA_IMAGE);
  const runCommand = `echo '${code.replace(/'/g, "'\\''")}' > Main.java && javac Main.java && echo '${inputTestCases.replace(/'/g, "'\\''")}' | java Main`;
  console.log(runCommand);

  const javadockerconatiner = await createContainer(JAVA_IMAGE, [
    "/bin/sh",
    "-c",
    runCommand,
  ]);
  console.log("container created");
  await javadockerconatiner.start();

  console.log("started the container");

  const loggerStream = await javadockerconatiner.logs({
    stdout: true,
    stderr: true,
    timestamps: false,
    follow: true,
  });

  loggerStream.on("data", (chunk) => {
    rawBufferLogs.push(chunk);
  });

  const Response = await new Promise((res) => {
    loggerStream.on("end", () => {
      console.log(rawBufferLogs);
      const completeBuffer = Buffer.concat(rawBufferLogs);
      const decodedStream = decodeDockerStreamOutput(completeBuffer);
      console.log(decodedStream);
      res(decodedStream);
    });
  });

  await javadockerconatiner.remove();
  return Response;

}

export default runJava;

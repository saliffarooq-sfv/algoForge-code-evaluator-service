import { CPP_IMAGE } from "../utils/constants";
import createContainer from "./containerFactory";
import decodeDockerStreamOutput from "./dockerHelper";
import pullDockerImage from "./pullImage";

export async function runCpp(code: string, inputTestCases: string = "") {

  const rawBufferLogs: Buffer[] = [];

  console.log("initializing a new cpp container");
  await pullDockerImage(CPP_IMAGE);
  const runCommand = `echo '${code.replace(/'/g, "'\\''")}' > main.cpp && g++ -O2 main.cpp -o main && echo '${inputTestCases.replace(/'/g, "'\\''")}' |  ./main`;
  console.log(runCommand);

  const cppDockerContainer = await createContainer(CPP_IMAGE, [
    "/bin/sh",
    "-c",
    runCommand,
  ]);
  console.log("container created");
  await cppDockerContainer.start();

  console.log("started the container");

  const loggerStream = await cppDockerContainer.logs({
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

  await cppDockerContainer.remove();

}

export default runCpp;

//import docker from "dockerode";
//import { TestCases } from "../types/testCases";
import { PYTHON_IMAGE } from "../utils/constants";
import createContainer from "./containerFactory";
import decodeDockerStreamOutput from "./dockerHelper";

export async function runPython(code: string, inputTestCases: string = "") {

    const rawBufferLogs: Buffer[] = [];

    console.log("initalizing a new python conatiner");
    const runCommand = `echo '${code.replace(/'/g, `'\\''`)}' > test.py && echo '${inputTestCases.replace(/'/g, `'\\''`)}' | python3 test.py`;
    console.log(runCommand);

    const pythondockerconatiner = await createContainer(PYTHON_IMAGE, [
        "/bin/sh",
        "-c",
        runCommand,
    ]);
    console.log("container created");
    await pythondockerconatiner.start();

    console.log("started the container");

    const loggerStream = await pythondockerconatiner.logs({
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
            console.log(decodedStream)
            res(decodeDockerStreamOutput);
        });
    });

    await pythondockerconatiner.remove();

    return

}

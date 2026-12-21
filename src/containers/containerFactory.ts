import Docker from "dockerode";

async function createContainer(imageName: string, cmdExecutable: string[]) {
    const docker = new Docker();

    const container = await docker.createContainer({
        Image: imageName,
        Cmd: cmdExecutable,
        AttachStdin: true,
        AttachStdout: true,
        AttachStderr: true,
        Tty: false,
        OpenStdin: true,

        HostConfig: {
            Memory: 128 * 1024 * 1024,
            MemorySwap: 128 * 1024 * 1024,
            NanoCpus: 500_000_000,
            PidsLimit: 64,
            NetworkMode: "none",
        },

    });
    return container;
}
export default createContainer;

import Docker from "dockerode";

export default async function pullDockerImage(imageName: string) {
  try {
    const docker = new Docker();
    return new Promise((resolve, reject) => {
      docker.pull(imageName, (err: Error | null, stream: NodeJS.ReadableStream) => {
        if (err) return reject(err);

        docker.modem.followProgress(
          stream,
          (err: Error | null, response: unknown) => (err ? reject(err) : resolve(response)),
          (event: { status?: string }) => {
            console.log(event.status);
          },
        );
      });
    });
  } catch (error) {
    console.log(error);
  }
}

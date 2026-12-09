import { Redis } from "ioredis";

import ServerConfig from "./serverConfig";

const redisConfig = {
  port: ServerConfig.REDIS_PORT,
  host: ServerConfig.REDIS_HOST,
  MaxRetriesPerRequestError: null,
};

const redisConnection = new Redis(redisConfig);

export default redisConnection;

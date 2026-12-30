import Redis, { type RedisOptions } from 'ioredis';
import { serverConfig } from './server.config';

export const redisConfig: RedisOptions = {
  host: serverConfig.REDIS.HOST,
  port: serverConfig.REDIS.PORT,
  maxRetriesPerRequest: null,
};

const redisConnection = new Redis(redisConfig);

export default redisConnection;


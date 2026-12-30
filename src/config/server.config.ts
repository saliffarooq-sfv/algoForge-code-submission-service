import { env } from './env';

export const serverConfig = {
  PORT: env.PORT,
  NODE_ENV: env.NODE_ENV,
  ATLAS_DB_URL: env.ATLAS_DB_URL,
  REDIS: {
    HOST: env.REDIS_HOST,
    PORT: env.REDIS_PORT,
  },
} as const;

import { env } from './env';

export const serverConfig = {
  PORT: env.PORT,
  NODE_ENV: env.NODE_ENV,
} as const;

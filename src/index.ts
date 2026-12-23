import Fastify from 'fastify';
import app from './app';
import { env } from './config/env';

const fastify = Fastify({ logger: false });

fastify.register(app);

fastify.listen({ port: env.PORT }, (err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server is running on port ${env.PORT}`);
});

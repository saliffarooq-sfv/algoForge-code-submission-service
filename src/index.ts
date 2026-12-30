import Fastify from 'fastify';
import app from './app';
import { env } from './config/env';
import connectionToDB from './config/dbConfig';

const fastify = Fastify({ logger: false });

fastify.register(app);

fastify.listen({ port: env.PORT }, async (err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  await connectionToDB();
  console.log(`Server is running on port ${env.PORT}`);
});

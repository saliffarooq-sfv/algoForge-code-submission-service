import { FastifyReply, FastifyRequest } from "fastify";


function
    pingRequest(_request: FastifyRequest, reply: FastifyReply) {
    return reply.send({ message: 'pong' });


}

export default pingRequest;
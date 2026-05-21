import fastify from 'fastify';
import { teams, drivers } from './data/mockData';

const server = fastify({ logger: true });

server.get('/teams', async () => {
  return teams;
});

server.get('/drivers', async () => {
  return drivers;
});

server.get('/teams/:id', async (request) => {
  const { id } = request.params as { id: string };
  return teams.find((t) => t.id === Number(id)) || { error: 'Team not found' };
});

server.get('/drivers/:id', async (request) => {
  const { id } = request.params as { id: string };
  return drivers.find((d) => d.id === Number(id)) || { error: 'Driver not found' };
});

server.listen({ port: 3000 }, (err, address) => {
  if (err) {
    server.log.error(err);
    process.exit(1);
  }
  server.log.info(`Server listening at ${address}`);
});

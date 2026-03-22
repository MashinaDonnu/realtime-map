import dotenv from 'dotenv';
import express from 'express';
import http from 'http';
import { WsServer } from '@/ws-server';
import { MapObjectsHandler } from '@/map-objects-handler';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(express.json());

const server = http.createServer(app);

const wsServer = new WsServer(server, [MapObjectsHandler]);

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

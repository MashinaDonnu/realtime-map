import dotenv from 'dotenv';
import express from 'express';
import http from 'http';
import { WsServer } from '@/ws-server';
import { MapObjectsHandler } from '@/map-objects-handler';
import authRoutes from '@/routes/auth-routes';
import cors from 'cors';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json());
app.use('/', authRoutes);

const server = http.createServer(app);

const wsServer = new WsServer(server, [MapObjectsHandler]);

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

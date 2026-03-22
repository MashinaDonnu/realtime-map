import { Server } from 'node:http';
import EventEmitter from 'node:events';

import { Server as SocketIoServer, Socket } from 'socket.io';

import { WsHandler, WsHandlerConstructor } from '@/common/types/ws-handler.type';

export class WsServer {
  eventEmitter = new EventEmitter();
  protected websocketServer: SocketIoServer;
  protected connectionHandlers: WeakMap<WsServerAgent, WsHandler[]> = new WeakMap();

  constructor(
    protected readonly server: Server,
    protected readonly handlerConstructors: WsHandlerConstructor[]
  ) {
    this.websocketServer = new SocketIoServer(this.server, {
      cors: {
        origin: process.env.SOCKET_IO_CORS_ORIGIN || '*'
      }
    });

    this.init();
  }

  init(): void {
    this.websocketServer.on('connection', (ws) => {
      console.log('Client connected', ws.id);
      const agent = new WsServerAgent(ws, this);
      this.runHandlers(agent);
    });
  }

  protected runHandlers(agent: WsServerAgent): void {
    const instances = this.handlerConstructors.map((Handler) => new Handler());

    for (const handler of instances) {
      handler.run(agent);
    }

    this.connectionHandlers.set(agent, instances);
  }

  destroyHandlers(agent: WsServerAgent): void {
    const handlers = this.connectionHandlers.get(agent);

    if (!handlers) {
      return;
    }

    for (const handler of handlers) {
      handler.destroy();
    }

    this.connectionHandlers.delete(agent);
  }
}

export class WsServerAgent {
  eventName = `EVENT-${Math.random().toString(16).slice(2)}`;

  constructor(
    public readonly connection: Socket,
    protected readonly wsServer: WsServer
  ) {
    connection.on('disconnect', (reason) => {
      console.log('Client disconnected', reason);
      this.wsServer.eventEmitter.removeAllListeners(this.eventName);
      this.wsServer.destroyHandlers(this);
    });

    connection.on('error', (err) => {
      console.log('Ws error', err);
      this.wsServer.eventEmitter.removeAllListeners(this.eventName);
      this.wsServer.destroyHandlers(this);
    });

    this.initMessagesListener();
  }

  sendMessage(event: string, payload: unknown): void {
    this.connection.emit(event, payload);
  }

  onMessage(cb: (message: { event: string; payload: unknown }) => void): void {
    this.wsServer.eventEmitter.on(this.eventName, cb);
  }

  protected initMessagesListener(): void {
    this.connection.onAny((event, ...args) => {
      const payload = args.length <= 1 ? args[0] : args;

      this.wsServer.eventEmitter.emit(this.eventName, {
        event,
        payload
      });

      this.connection.emit('received', {
        event,
        data: { echo: payload }
      });
    });
  }
}

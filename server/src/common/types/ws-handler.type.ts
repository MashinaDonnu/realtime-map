import { WsServerAgent } from '@/ws-server';

export interface WsHandler {
  run(agent: WsServerAgent): void
  destroy(): void
}

export type WsHandlerConstructor = new () => WsHandler

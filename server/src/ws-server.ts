import { Server } from 'node:http'
import EventEmitter from 'node:events'

import WebSocket from 'ws'

import { WsHandler, WsHandlerConstructor } from '@/common/types/ws-handler.type'

export class WsServer {
  eventEmitter = new EventEmitter()
  protected websocketServer: WebSocket.Server
  protected connectionHandlers: WeakMap<WsServerAgent, WsHandler[]> = new WeakMap()

  constructor(
    protected readonly server: Server,
    protected readonly handlerConstructors: WsHandlerConstructor[]
  ) {
    this.websocketServer = new WebSocket.Server({ server: this.server })

    this.init()
  }

  init(): void {
    this.websocketServer.on('connection', (ws) => {
      const agent = new WsServerAgent(ws, this)
      this.runHandlers(agent)
    })
  }

  protected runHandlers(agent: WsServerAgent): void {
    const instances = this.handlerConstructors.map((Handler) => new Handler())

    for (const handler of instances) {
      handler.run(agent)
    }

    this.connectionHandlers.set(agent, instances)
  }

  destroyHandlers(agent: WsServerAgent): void {
    const handlers = this.connectionHandlers.get(agent)

    if (!handlers) {
      return
    }

    for (const handler of handlers) {
      handler.destroy()
    }

    this.connectionHandlers.delete(agent)
  }
}

export class WsServerAgent {
  eventName = `EVENT-${Math.random().toString(16).slice(2)}`

  constructor(
    public readonly connection: WebSocket,
    protected readonly wsServer: WsServer
  ) {
    connection.on('close', () => {
      console.log('Client disconnected')
      this.wsServer.eventEmitter.removeAllListeners(this.eventName)
      this.wsServer.destroyHandlers(this)
    })

    connection.on('error', (err) => {
      console.log('Ws error', err)
      this.wsServer.eventEmitter.removeAllListeners(this.eventName)
      this.wsServer.destroyHandlers(this)
    })

    this.initMessagesListener()
  }

  sendMessage(event: string, payload: unknown): void {
    if (this.connection.readyState === WebSocket.OPEN) {
      this.connection.send(JSON.stringify({ [event]: payload }))
    }
  }

  onMessage(cb: (payload: unknown) => void): void {
    this.wsServer.eventEmitter.on(this.eventName, cb)
  }

  protected initMessagesListener(): void {
    this.connection.on('message', (rawMessage) => {
      const textMessage = rawMessage.toString()
      let payload: unknown

      try {
        payload = JSON.parse(textMessage)
      } catch (err) {
        console.log('Message parse error', err)
        payload = textMessage
      }

      this.wsServer.eventEmitter.emit(this.eventName, payload)

      if (this.connection.readyState === WebSocket.OPEN) {
        this.connection.send(JSON.stringify({
          event: 'received',
          data: { echo: payload }
        }))
      }
    })
  }
}

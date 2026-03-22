import {io, type Socket} from "socket.io-client";
import {env} from "@/shared/lib/utils/env-ultil.ts";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type SocketClientMessageCb<T = any> = (data: T) => void;

export interface SocketClientOptions {
    uri: string;
}

export class SocketClient {
    connected = false;
    protected socket: Socket | null = null;
    protected onMessageSubscribers: Map<string, SocketClientMessageCb[]> = new Map();

    constructor(protected readonly options: SocketClientOptions) {
    }

    addMessageListener<T>(event: string, cb: SocketClientMessageCb<T>): void {
        const callbacks = this.onMessageSubscribers.get(event) ?? [];
        this.onMessageSubscribers.set(event,  [...callbacks, cb]);
    }

    removeMessageListener<T>(event: string, fn: SocketClientMessageCb<T>): void {
        const callbacks = this.onMessageSubscribers.get(event) ?? [];
        this.onMessageSubscribers.set(event,  callbacks.filter(cb => cb !== fn));
    }

    connect(): void {
        // Already connected
        if (this.socket) {
            return;
        }

        const socket = io(this.options.uri);
        this.socket = socket;

        socket.on('connect', () => {
            this.connected = true;
            console.log('socket connected', socket.id);
        });

        socket.on('disconnect', (reason) => {
            this.connected = false;
            this.socket = null;
            console.log('socket disconnected', reason);
        });

        socket.onAny((event, message) => this.notifySubscribers(event, message));
    }

    disconnect(): void {
        this.connected = false;
        this.socket?.removeAllListeners();
        this.socket?.disconnect();
        this.socket = null;
    }

    protected notifySubscribers<T>(
        event: string,
        message: T
    ): void {
        const current = this.onMessageSubscribers.get(event) ?? [];
        current.forEach((subscriber) => subscriber(message));
    }
}

export default new SocketClient({ uri: env('SOCKET_URI') });

import {useEffect, useRef, useState} from "react";
import {io, type Socket} from "socket.io-client";
import {env} from "@/shared/lib/utils/env-ultil.ts";

export const useSocket = () => {
    const [currentMessage, setCurrentMessage] = useState();

    const socketRef = useRef<Socket | null>(null);

    useEffect(() => {
        const uri = env('SOCKET_URI');
        const socket = io(uri);
        socketRef.current = socket

        socket.on('connect', () => {
            console.log('socket connected', socket.id)
        })

        socket.on('disconnect', (reason) => {
            console.log('socket disconnected', reason)
        })

        socket.on('data', (message) => {
            setCurrentMessage(message);
        })

        return () => {
            socket.removeAllListeners()
            socket.disconnect()
            socketRef.current = null
        }
    }, [])


    return {
        currentMessage
    }
}

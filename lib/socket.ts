'use client';

import { io, Socket } from 'socket.io-client';
import { useEffect } from 'react';

let socket: Socket | null = null;

function getSocket(): Socket {
  if (!socket) {
    const socketUrl = process.env.NEXT_PUBLIC_API_URL || '';
    socket = io(socketUrl, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    });
  }
  return socket;
}

export function closeSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

export function useQueueUpdates(callback: (data: unknown) => void) {
  useEffect(() => {
    const s = getSocket();
    s.on('queueUpdated', callback);
    return () => {
      s.off('queueUpdated', callback);
    };
  }, [callback]);
}

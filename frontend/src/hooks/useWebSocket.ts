import { useEffect, useState, useRef, useCallback } from "react";

export function useWebSocket(ticker: string, throttleMs: number = 100) {
  const [data, setData] = useState<any>(null);
  const [connected, setConnected] = useState<boolean>(false);
  const socketRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<any>(null);
  const reconnectDelayRef = useRef<number>(1000); // Starting backoff at 1s
  const lastUpdateRef = useRef<number>(0);
  const pendingDataRef = useRef<any>(null);
  const tickerRef = useRef<string>(ticker);

  // Sync ref to prevent closure capture issues on hot re-connects
  useEffect(() => {
    tickerRef.current = ticker;
  }, [ticker]);

  const connect = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.onclose = null;
      socketRef.current.onerror = null;
      socketRef.current.close();
    }

    // Connect to backend's dynamic WebSocket route (using 127.0.0.1 to avoid macOS localhost IPv6 resolution issues)
    const wsUrl = `ws://127.0.0.1:8000/api/ws/live/${tickerRef.current.toLowerCase()}`;
    const ws = new WebSocket(wsUrl);
    socketRef.current = ws;

    ws.onopen = () => {
      setConnected(true);
      reconnectDelayRef.current = 1000; // Reset backoff delay on successful connection
    };

    ws.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);
        const now = Date.now();
        
        // Render Throttling Layer: prevent browser paint overload under sub-second updates
        if (now - lastUpdateRef.current >= throttleMs) {
          setData(payload);
          lastUpdateRef.current = now;
          pendingDataRef.current = null;
        } else {
          pendingDataRef.current = payload;
        }
      } catch (err) {
        console.error("Failed to parse WebSocket packet:", err);
      }
    };

    ws.onclose = () => {
      setConnected(false);
      socketRef.current = null;
      
      // Resilient Exponential Backoff Reconnection
      const delay = reconnectDelayRef.current;
      reconnectDelayRef.current = Math.min(delay * 2, 10000); // Cap reconnect attempt delay at 10s
      
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      reconnectTimeoutRef.current = setTimeout(() => {
        connect();
      }, delay);
    };

    ws.onerror = (err) => {
      console.error("WebSocket standard socket error caught:", err);
      // Let standard browser close event trigger reconnection naturally via ws.onclose
    };
  }, [throttleMs]);

  // Dynamic flush mechanism for throttled updates
  useEffect(() => {
    const flushInterval = setInterval(() => {
      if (pendingDataRef.current) {
        const now = Date.now();
        setData(pendingDataRef.current);
        lastUpdateRef.current = now;
        pendingDataRef.current = null;
      }
    }, throttleMs);

    return () => clearInterval(flushInterval);
  }, [throttleMs]);

  // Initialize and tear down connections safely
  useEffect(() => {
    connect();

    return () => {
      if (socketRef.current) {
        socketRef.current.onclose = null;
        socketRef.current.onerror = null;
        socketRef.current.close();
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, [ticker, connect]);

  return { data, connected };
}

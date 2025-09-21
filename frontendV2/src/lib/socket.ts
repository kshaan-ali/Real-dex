import { io } from 'socket.io-client';

// Initialize Socket.IO client
export const socket = io(import.meta.env.VITE_BACKEND_URL || 'ws://localhost:3001', {
  transports: ['websocket'],
  autoConnect: true,
});

// Socket event types
export interface OrderData {
  _id: string;
  id: string;
  __v: number;
  active: boolean;
  amount: string;      // Big number (wei or token units)
  base: string;        // Base token address
  filled: string;      // Filled amount (string because it’s big number)
  isBuy: boolean;      // true = buy, false = sell
  matched: boolean;    // whether matched
  price: string;       // price as string
  quote: string;       // Quote token address
  txHash: string;      // Transaction hash
  user: string;        // User wallet address
}



export interface TradeData {
  id: string;
  pairId: string;
  price: string;
  amount: string;
  side: 'buy' | 'sell';
  timestamp: number;
  maker: string;
  taker: string;
}

export interface PairData {
  id: string;
  base: string;
  quote: string;
  baseSymbol: string;
  quoteSymbol: string;
  isActive: boolean;
  baseDecimals: number;
  quoteDecimals: number;
  
}
import axios from 'axios';
import { PairData, OrderData, TradeData } from './socket';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// API endpoints
export const fetchPairs = async (): Promise<PairData[]> => {
  const response = await api.get('/api/pairs');
  return response.data;
};

export const fetchOrders = async (pairId?: string): Promise<OrderData[]> => {
  const response = await api.get('/api/orders', {
    params: pairId ? { pairId } : {},
  });
  return response.data;
};

export const fetchTrades = async (pairId?: string, limit = 50): Promise<TradeData[]> => {
  const response = await api.get('/api/trades', {
    params: { pairId, limit },
  });
  return response.data;
};

export const fetchCandlestickData = async (
  pairId: string,
  interval = '1h',
  limit = 100
) => {
  const response = await api.get('/api/candles', {
    params: { pairId, interval, limit },
  });
  return response.data;
};
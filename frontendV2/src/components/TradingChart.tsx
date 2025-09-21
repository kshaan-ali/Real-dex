// src/components/TradingChart.tsx
import { useEffect, useState, useCallback } from "react";
import { socket } from "@/lib/socket";
import { fetchTrades } from "@/lib/api";
import {
  ResponsiveContainer,
  ComposedChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
} from "recharts";
import { Rectangle, Line as SVGLine } from "recharts";
import { ethers } from "ethers";

interface TradingChartProps {
  pairId: string | null;
  baseDecimals?: number;
  quoteDecimals?: number;
}

export interface TradeData {
  tradeId: string;
  buyId: string;
  sellId: string;
  price: string;
  amount: string;
  pairId: string;
  timestamp?: number;
}

interface CandleData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

function truncate(numStr: string, decimals: number) {
  if (!numStr.includes(".")) return numStr;
  const [int, dec] = numStr.split(".");
  return `${int}.${dec.slice(0, decimals)}`;
}

// custom candlestick
const CustomCandle = (props: any) => {
  const { x, width, yAxis, payload } = props;

  const open = yAxis.scale(payload.open);
  const close = yAxis.scale(payload.close);
  const high = yAxis.scale(payload.high);
  const low = yAxis.scale(payload.low);

  const fill = payload.close >= payload.open ? "#4caf50" : "#f44336";
  const candleX = x + width / 4;
  const candleWidth = width / 2;

  return (
    <g>
      <SVGLine
        x1={x + width / 2}
        x2={x + width / 2}
        y1={high}
        y2={low}
        stroke={fill}
        strokeWidth={1}
      />
      <Rectangle
        x={candleX}
        y={Math.min(open, close)}
        width={candleWidth}
        height={Math.abs(close - open) || 1}
        fill={fill}
      />
    </g>
  );
};

// bucket timestamp into timeframe
function bucketTime(ts: number, minutes: number) {
  const d = new Date(ts);
  d.setSeconds(0, 0);
  const bucket = Math.floor(d.getMinutes() / minutes) * minutes;
  d.setMinutes(bucket);
  return d.getTime();
}

const TradingChart: React.FC<TradingChartProps> = ({
  pairId,
  baseDecimals = 18,
  quoteDecimals = 18,
}) => {
  const [chartData, setChartData] = useState<CandleData[]>([]);
  const [timeframe, setTimeframe] = useState<number>(5); // default 5m

  const handleNewTrade = useCallback(
    (trade: TradeData) => {
      if (!pairId || trade.pairId !== pairId) return;

      const price = parseFloat(
        truncate(ethers.formatUnits(trade.price, quoteDecimals), 4)
      );
      const volume = parseFloat(
        truncate(ethers.formatUnits(trade.amount, baseDecimals), 4)
      );

      const bucket = bucketTime(trade.timestamp || Date.now(), timeframe);
      const timeKey = new Date(bucket).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      setChartData((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.time === timeKey) {
          return [
            ...prev.slice(0, -1),
            {
              ...last,
              close: price,
              high: Math.max(last.high, price),
              low: Math.min(last.low, price),
              volume: last.volume + volume,
            },
          ];
        }
        return [
          ...prev,
          { time: timeKey, open: price, high: price, low: price, close: price, volume },
        ].slice(-100);
      });
    },
    [pairId, baseDecimals, quoteDecimals, timeframe]
  );

  useEffect(() => {
    if (!pairId) return;

    const loadHistory = async () => {
      try {
        const trades = (await fetchTrades(pairId) as unknown) as TradeData[];
        const formatted: Record<number, CandleData> = {};

        trades.forEach((t) => {
          const price = parseFloat(
            truncate(ethers.formatUnits(t.price, quoteDecimals), 4)
          );
          const volume = parseFloat(
            truncate(ethers.formatUnits(t.amount, baseDecimals), 4)
          );
          const bucket = bucketTime(t.timestamp || Date.now(), timeframe);

          if (!formatted[bucket]) {
            formatted[bucket] = {
              time: new Date(bucket).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
              open: price,
              high: price,
              low: price,
              close: price,
              volume,
            };
          } else {
            const c = formatted[bucket];
            c.close = price;
            c.high = Math.max(c.high, price);
            c.low = Math.min(c.low, price);
            c.volume += volume;
          }
        });

        setChartData(Object.values(formatted).slice(-100));
      } catch (err) {
        console.error("Error fetching trades:", err);
      }
    };

    loadHistory();

    socket.on("orderMatched", handleNewTrade);
    return () => {
      socket.off("orderMatched", handleNewTrade);
    };
  }, [pairId, handleNewTrade, baseDecimals, quoteDecimals, timeframe]);

  return (
    <div className="w-full h-96 bg-card rounded-2xl p-4 shadow flex flex-col">
      {/* timeframe selector */}
      <div className="flex gap-2 mb-2">
        {[1, 5, 15, 60].map((t) => (
          <button
            key={t}
            className={`px-2 py-1 rounded ${
              timeframe === t ? "bg-primary text-white" : "bg-muted"
            }`}
            onClick={() => setTimeframe(t)}
          >
            {t < 60 ? `${t}m` : `${t / 60}h`}
          </button>
        ))}
      </div>

      {chartData.length === 0 ? (
        <p className="text-sm text-muted-foreground">No trades yet</p>
      ) : (
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis
              yAxisId="left"
              orientation="left"
              stroke="#8884d8"
              tickFormatter={(val) => val.toFixed(4)}
              domain={["auto", "auto"]}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#82ca9d"
              tickFormatter={(val) => val.toFixed(2)}
            />
            <Tooltip />
            {/* Custom candle renderer */}
            {chartData.map((entry, i) => (
              <CustomCandle
                key={i}
                x={i * 20}
                width={15}
                payload={entry}
                yAxis={{
                  scale: (val: number) =>
                    300 - ((val - Math.min(...chartData.map((c) => c.low))) /
                      (Math.max(...chartData.map((c) => c.high)) -
                        Math.min(...chartData.map((c) => c.low)))) *
                      300,
                }}
              />
            ))}
            <Bar
              yAxisId="right"
              dataKey="volume"
              barSize={20}
              fill="#82ca9d"
              opacity={0.3}
            />
          </ComposedChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default TradingChart;

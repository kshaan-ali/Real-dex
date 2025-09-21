import { useState, useEffect } from "react";
import { Clock, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TradeData, socket } from "@/lib/socket";
import { fetchTrades } from "@/lib/api";
import { ethers } from "ethers";
import { pairs } from "@/config/pair";

interface RecentTradesProps {
  pairId: string | null;
}

const RecentTrades = ({ pairId }: RecentTradesProps) => {
  const [trades, setTrades] = useState<TradeData[]>([]);
  const [loading, setLoading] = useState(true);

  // Lookup decimals for base/quote from pairs config
  const pair = pairs.find((p) => p.id === pairId);
  const baseDecimals = pair?.baseDecimals ?? 18;
  const quoteDecimals = pair?.quoteDecimals ?? 18;

  // Formatting helper
  const formatNumber = (
    value: string | bigint,
    decimals = 18,
    displayDecimals = 3
  ) => {
    try {
      const normalized = parseFloat(ethers.formatUnits(value, decimals));
      if (isNaN(normalized)) return "-";
      return normalized
        .toFixed(displayDecimals)
        .replace(/(\.\d*?[1-9])0+$/, "$1") // trim trailing zeros
        .replace(/\.0+$/, ""); // remove ".000"
    } catch {
      return "-";
    }
  };

  useEffect(() => {
    if (!pairId) return;
    let mounted = true;

    const loadTrades = async () => {
      try {
        setLoading(true);
        const data = await fetchTrades(pairId);
        if (mounted) setTrades(data);
      } catch (error) {
        console.error("Failed to fetch trades:", error);
      } finally {
        setLoading(false);
      }
    };
    loadTrades();

    const handleOrderMatched = (tradeEvent: any) => {
      const trade: TradeData = {
        id: tradeEvent.tradeId || tradeEvent.txHash,
        pairId: tradeEvent.pairId || pairId,
        price: tradeEvent.price,
        amount: tradeEvent.amount,
        side: tradeEvent.buyId === tradeEvent.maker ? "buy" : "sell",
        timestamp: tradeEvent.timestamp
          ? new Date(tradeEvent.timestamp).getTime()
          : Date.now(),
        maker: tradeEvent.buyId || "",
        taker: tradeEvent.sellId || "",
      };

      setTrades((prev) => [trade, ...prev.slice(0, 49)]);
    };

    socket.on("orderMatched", handleOrderMatched);
    return () => {
      mounted = false;
      socket.off("orderMatched", handleOrderMatched);
    };
  }, [pairId]);

  const formatTime = (timestamp: number) =>
    new Date(timestamp).toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

  if (loading) {
    return (
      <Card className="w-full">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Clock className="h-5 w-5" /> Recent Trades
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="h-10 bg-muted/30 rounded animate-pulse w-full"
              />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader className="pb-2 flex flex-col gap-2">
        <div className="flex items-center gap-2 text-lg">
          <Clock className="h-5 w-5" /> Recent Trades
        </div>
        {/* Sticky headers */}
        <div className="flex font-mono text-xs text-muted-foreground w-full border-b border-border sticky top-0 bg-card z-10">
          <div className="w-[120px] px-2">Price</div>
          <div className="w-[100px] text-right px-2">Amount</div>
          <div className="w-[120px] text-right px-2">Total</div>
          <div className="w-[100px] text-right px-2">Time</div>
        </div>
      </CardHeader>
      <CardContent className="max-h-[500px] overflow-y-auto w-full">
        {trades.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No recent trades
          </div>
        ) : (
          <div className="divide-y divide-border">
            {trades.map((trade) => {
              const amount = ethers.formatUnits(trade.amount, baseDecimals);
              const price = ethers.formatUnits(trade.price, quoteDecimals);
              const total =
                parseFloat(price) * parseFloat(amount);

              return (
                <div
                  key={trade.id}
                  className={`flex text-sm font-mono py-2 px-2 items-center hover:bg-accent/30 transition-colors`}
                >
                  {/* Price */}
                  <div className="w-[120px] flex items-center gap-1">
                    {trade.side === "buy" ? (
                      <TrendingUp className="h-3 w-3 text-buy" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-sell" />
                    )}
                    <span
                      className={trade.side === "buy" ? "text-buy" : "text-sell"}
                    >
                      {formatNumber(trade.price, quoteDecimals, 3)}
                    </span>
                  </div>

                  {/* Amount */}
                  <div className="w-[100px] text-right">
                    {formatNumber(trade.amount, baseDecimals, 3)}
                  </div>

                  {/* Total */}
                  <div className="w-[120px] text-right text-muted-foreground">
                    {formatNumber(total.toString(), 0, 3)}
                  </div>

                  {/* Time */}
                  <div className="w-[100px] text-right text-xs text-muted-foreground">
                    {formatTime(trade.timestamp)}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentTrades;

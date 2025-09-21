import { useState, useEffect, useRef } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { OrderData, socket } from "@/lib/socket";
import { fetchOrders } from "@/lib/api";
import { ethers } from "ethers";
import { pairs } from "@/config/pair";

interface OrderbookProps {
  pairId: string | null;
}

export default function Orderbook({ pairId }: OrderbookProps) {
  const [orders, setOrders] = useState<OrderData[]>([]);
  const pair = pairs.find((p) => p.id === pairId);
  const pairRef = useRef(pair);

  useEffect(() => { pairRef.current = pair; }, [pair]);

  useEffect(() => {
    if (!pairId) return;
    let mounted = true;

    const load = async () => {
      const data = await fetchOrders(pairId);
      if (mounted) setOrders(data.filter((o) => o.active));
    };
    load();

    const handleOrderUpdate = (update: OrderData) => {
      const currPair = pairRef.current;
      if (!currPair) return;
      if (update.base === currPair.base && update.quote === currPair.quote) {
        setOrders((prev) => {
          if (!update.active) return prev.filter((o) => o.id !== update.id);
          const idx = prev.findIndex((o) => o.id === update.id);
          if (idx !== -1) {
            const newArr = [...prev];
            newArr[idx] = update;
            return newArr;
          }
          return [...prev, update];
        });
      }
    };

    socket.on("orderPlaced", handleOrderUpdate);
    socket.on("orderCancelled", handleOrderUpdate);
    socket.on("orderMatched", handleOrderUpdate);

    return () => {
      mounted = false;
      socket.off("orderPlaced", handleOrderUpdate);
      socket.off("orderCancelled", handleOrderUpdate);
      socket.off("orderMatched", handleOrderUpdate);
    };
  }, [pairId]);

  if (!pair) return <div>Select a pair</div>;

  const formatAmount = (val: string) =>
    pair && pair.baseDecimals ? Number(ethers.formatUnits(val, pair.baseDecimals)) : 0;
  const formatPrice = (val: string) =>
    pair && pair.quoteDecimals ? Number(val) / 10 ** pair.quoteDecimals : 0;

  const nfAmount = new Intl.NumberFormat("en-US", { minimumFractionDigits: 4, maximumFractionDigits: 4 });
  const nfPrice = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 6 });

  const sellOrders = orders.filter((o) => !o.isBuy).sort((a, b) => Number(a.price) - Number(b.price));
  const buyOrders = orders.filter((o) => o.isBuy).sort((a, b) => Number(b.price) - Number(a.price));

  // Compute cumulative depth
  const cumulate = (list: OrderData[]) => {
    let total = 0;
    return list.map((o) => {
      const amount = formatAmount(o.amount);
      const price = formatPrice(o.price);
      const value = amount * price;
      total += value;
      return { ...o, amount, price, value, cumulative: total };
    });
  };

  const sells = cumulate(sellOrders);
  const buys = cumulate(buyOrders);

  const maxSellCum = sells.length ? sells[sells.length - 1].cumulative : 1;
  const maxBuyCum = buys.length ? buys[buys.length - 1].cumulative : 1;

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="text-sm">
          Orderbook ({pair.baseSymbol}/{pair.quoteSymbol})
        </CardTitle>
      </CardHeader>

      <div className="grid grid-cols-2 divide-x h-[400px] text-xs font-mono">
        {/* SELL SIDE */}
        <div className="flex flex-col-reverse overflow-y-auto">
          {sells.map((o) => (
            <div
              key={o.id}
              className="grid grid-cols-3 relative px-1 py-0.5"
            >
              <span className="text-red-500">{nfPrice.format(o.price)}</span>
              <span>{nfAmount.format(o.amount)}</span>
              <span>{nfAmount.format(o.value)}</span>
              <div
                className="absolute inset-y-0 right-0 bg-red-500/20 -z-10"
                style={{ width: `${(o.cumulative / maxSellCum) * 100}%` }}
              />
            </div>
          ))}
        </div>

        {/* BUY SIDE */}
        <div className="flex flex-col overflow-y-auto">
          {buys.map((o) => (
            <div
              key={o.id}
              className="grid grid-cols-3 relative px-1 py-0.5"
            >
              <span className="text-green-500">{nfPrice.format(o.price)}</span>
              <span>{nfAmount.format(o.amount)}</span>
              <span>{nfAmount.format(o.value)}</span>
              <div
                className="absolute inset-y-0 left-0 bg-green-500/20 -z-10"
                style={{ width: `${(o.cumulative / maxBuyCum) * 100}%` }}
              />
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

import { useState, useEffect } from 'react';
import { ChevronDown, TrendingUp, TrendingDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { PairData } from '@/lib/socket';
import { fetchPairs } from '@/lib/api';

interface MarketSelectorProps {
  selectedPair: PairData | null;
  onPairChange: (pair: PairData) => void;
}

const MarketSelector = ({ selectedPair, onPairChange }: MarketSelectorProps) => {
  const [pairs, setPairs] = useState<PairData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPairs = async () => {
      try {
        const data = await fetchPairs();
        setPairs(data);
        if (data.length > 0 && !selectedPair) {
          onPairChange(data[0]);
        }
      } catch (error) {
        console.error('Failed to fetch pairs:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPairs();
  }, [selectedPair, onPairChange]);

  const formatPrice = (price: string) => {
    return parseFloat(price).toFixed(6);
  };

  const formatPriceChange = (change: string) => {
    const changeNum = parseFloat(change);
    return {
      value: Math.abs(changeNum).toFixed(2),
      isPositive: changeNum >= 0,
    };
  };

  if (loading) {
    return (
      <div className="w-64 h-12 bg-card rounded-lg animate-pulse border border-border" />
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="trading"
          size="lg"
          className="w-64 justify-between bg-card hover:bg-muted/50"
        >
          <div className="flex flex-col items-start">
            <span className="font-bold text-lg">
              {selectedPair ? `${selectedPair.baseSymbol}/${selectedPair.quoteSymbol}` : 'Select Pair'}
            </span>
            {selectedPair && (
              <span className="text-sm text-muted-foreground font-mono">
                ${formatPrice(selectedPair.lastPrice)}
              </span>
            )}
          </div>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80 max-h-96 overflow-y-auto bg-card border-border">
        {pairs.map((pair) => {
          const priceChange = formatPriceChange(pair.priceChange24h);
          
          return (
            <DropdownMenuItem
              key={pair.id}
              onClick={() => onPairChange(pair)}
              className="flex items-center justify-between p-4 hover:bg-muted/50 cursor-pointer"
            >
              <div className="flex flex-col">
                <span className="font-semibold text-base">
                  {pair.baseSymbol}/{pair.quoteSymbol}
                </span>
                <span className="text-sm text-muted-foreground">
                  Vol: {parseFloat(pair.volume24h).toLocaleString()}
                </span>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-mono font-semibold">
                  ${formatPrice(pair.lastPrice)}
                </span>
                <div
                  className={`flex items-center gap-1 text-sm font-medium ${
                    priceChange.isPositive ? 'text-buy' : 'text-sell'
                  }`}
                >
                  {priceChange.isPositive ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {priceChange.value}%
                </div>
              </div>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default MarketSelector;
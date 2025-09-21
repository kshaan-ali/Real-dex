import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import WalletConnect from '@/components/WalletConnect';
import MarketSelector from '@/components/MarketSelector';
import Orderbook from '@/components/Orderbook';
import RecentTrades from '@/components/RecentTrades';
import PlaceOrderForm from '@/components/PlaceOrderForm';
import Portfolio from '@/components/Portfolio';
import TradingChart from '@/components/TradingChart';
import { PairData } from '@/lib/socket';
import { fetchPairs } from '@/lib/api';
import ConnectButton from '@/components/connectButton';
import { pairs } from '@/config/pair';

const Trade = () => {
  const [searchParams] = useSearchParams();
  const [selectedPair, setSelectedPair] = useState<PairData | null>(() => {
  const pid = searchParams.get('pair');
  return pid ? pairs.find(pair => pair.id === pid) || null : null;
});

  const pairId = searchParams.get('pair');
  console.log('Immediate pairId:', pairId);

  // ✅ Fix: move setSelectedPair inside useEffect
  useEffect(() => {
    if (pairId) {
      const foundPair = pairs.find(pair => pair.id === pairId) || null;
      console.log('Found pair:', foundPair);
      setSelectedPair(foundPair);
    }
  }, [pairId]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Link to="/">
                <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  Real Dex
                </h1>
              </Link>
              <nav className="hidden md:flex items-center gap-6">
                <Link to="/pairs" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                  All Pairs
                </Link>
                <Link to="/trade" className="text-sm font-medium text-foreground">
                  Trade
                </Link>
              </nav>
              <MarketSelector
                selectedPair={selectedPair}
                onPairChange={setSelectedPair}
              />
            </div>
            
            <div className="flex items-center gap-4">
              <Link to="/admin">
                <Button variant="ghost" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Admin
                </Button>
              </Link>
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Trading Interface */}
      {selectedPair && <main className="max-w-7xl mx-auto px-1 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Column - Order Form & Portfolio */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            <PlaceOrderForm pairId={selectedPair.id || null} />
            <Portfolio pairId={selectedPair.id || null}/>
          </div>

          {/* Middle Column - Chart & Order Book */}
          <div className="col-span-12 lg:col-span-6 space-y-6">
            <TradingChart pairId={selectedPair.id || null} />
            <Orderbook pairId={selectedPair.id || null} />
          </div>

          {/* Right Column - Recent Trades */}
          <div className="col-span-12 lg:col-span-3">
            <RecentTrades pairId={selectedPair.id || null} />
          </div>
        </div>
      </main>}
    </div>
  );
};

export default Trade;

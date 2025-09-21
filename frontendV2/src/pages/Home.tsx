import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, BarChart3, Settings } from 'lucide-react';
import { fetchPairs } from '@/lib/api';
import { PairData } from '@/lib/socket';
import axios from 'axios';
import { AppKitConnectButton } from '@reown/appkit/react';
import ConnectButton from '@/components/connectButton';
import { pairs } from '@/config/pair';

const Home = () => {
  const [pairse, setPairs] = useState<PairData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPairs = async () => {
      try {
        // const pairsData = await axios.get<PairData[]>('http://localhost:3001/api/pairs').then((res) => res.data).catch(() => []); // TODO();
        // console.log(pairsData)
        setPairs(pairs);
      } catch (error) {
        console.error('Failed to fetch pairs:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPairs();
  }, []);

  const formatPrice = (price: string): string => {
    return parseFloat(price).toFixed(6);
  };

  const formatPriceChange = (change: string) => {
    const changeNum = parseFloat(change);
    return {
      value: Math.abs(changeNum).toFixed(2),
      isPositive: changeNum >= 0,
    };
  };

  const formatVolume = (volume: string): string => {
    const vol = parseFloat(volume);
    if (vol >= 1000000) {
      return `$${(vol / 1000000).toFixed(2)}M`;
    } else if (vol >= 1000) {
      return `$${(vol / 1000).toFixed(2)}K`;
    }
    return `$${vol.toFixed(2)}`;
  };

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
                <Link to="/pairs" className="text-sm font-medium text-foreground">
                  All Pairs
                </Link>
                <Link to="/trade" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                  Trade
                </Link>
              </nav>
            </div>
            
            <div className="flex items-center gap-4">
              <Link to="/admin">
                <Button variant="ghost" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Admin
                </Button>
              </Link>
              <ConnectButton></ConnectButton>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Trading Pairs</h2>
          <p className="text-muted-foreground">
            Browse all available trading pairs and start trading with real-time data.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-6 bg-muted rounded w-3/4"></div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-8 bg-muted rounded"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : pairs.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <BarChart3 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No Trading Pairs Available</h3>
              <p className="text-muted-foreground mb-4">
                There are currently no trading pairs configured. Contact an admin to add trading pairs.
              </p>
              <Link to="/admin">
                <Button>Go to Admin Panel</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pairs.map((pair) => {
              // const priceChange = formatPriceChange(pair);
              return (
                <Card key={pair.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="text-lg">
                        {pair.baseSymbol}/{pair.quoteSymbol}
                      </span>
                      {/* <Badge 
                        variant={priceChange.isPositive ? "default" : "destructive"}
                        className="flex items-center gap-1"
                      >
                        {priceChange.isPositive ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {priceChange.value}%
                      </Badge> */}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      
                      <div>
                        <p className="text-sm text-muted-foreground"></p>
                        {/* <p className="text-xl font-bold">${formatPrice(pair.lastPrice)}</p> */}
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground"></p>
                        {/* <p className="text-lg font-semibold">{formatVolume(pair.volume24h)}</p> */}
                      </div>


                      <Link to={`/trade?pair=${pair.id}`}>
                        <Button className="w-full">
                          Start Trading
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
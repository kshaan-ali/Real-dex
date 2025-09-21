import { useState, useEffect } from 'react';
import { Settings, Plus, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { useAccount } from 'wagmi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { PairData } from '@/lib/socket';
import { fetchPairs } from '@/lib/api';
import { toast } from '@/hooks/use-toast';

const Admin = () => {
  const { address, isConnected } = useAccount();
  const [pairs, setPairs] = useState<PairData[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Form state for adding new pair
  const [newPair, setNewPair] = useState({
    base: '',
    quote: '',
    baseSymbol: '',
    quoteSymbol: '',
  });

  // Mock admin addresses - in real app, this would be managed by smart contract
  const adminAddresses = ['0x...admin1', '0x...admin2'];
  const isAdmin = isConnected && adminAddresses.includes(address || '');

  useEffect(() => {
    const loadPairs = async () => {
      try {
        const data = await fetchPairs();
        setPairs(data);
      } catch (error) {
        console.error('Failed to fetch pairs:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPairs();
  }, []);

  const handleAddPair = async () => {
    if (!newPair.base || !newPair.quote || !newPair.baseSymbol || !newPair.quoteSymbol) {
      toast({
        title: "Invalid input",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    try {
      // In real app, this would call pairRegistry.addPair
      toast({
        title: "Pair added",
        description: `${newPair.baseSymbol}/${newPair.quoteSymbol} pair added successfully`,
      });

      // Reset form and close dialog
      setNewPair({ base: '', quote: '', baseSymbol: '', quoteSymbol: '' });
      setIsDialogOpen(false);

      // Refresh pairs list
      const data = await fetchPairs();
      setPairs(data);
    } catch (error) {
      console.error('Failed to add pair:', error);
      toast({
        title: "Failed to add pair",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  const handleTogglePair = async (pairId: string, isActive: boolean) => {
    try {
      // In real app, this would call pairRegistry.togglePair
      toast({
        title: `Pair ${isActive ? 'deactivated' : 'activated'}`,
        description: "Pair status updated successfully",
      });

      // Update local state
      setPairs(prev => prev.map(pair => 
        pair.id === pairId ? { ...pair, isActive: !isActive } : pair
      ));
    } catch (error) {
      console.error('Failed to toggle pair:', error);
      toast({
        title: "Failed to update pair",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-96 bg-card border-border">
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <Settings className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-2xl font-bold mb-2">Admin Panel</h2>
              <p className="text-muted-foreground mb-4">
                Connect your wallet to access admin features
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-96 bg-card border-border">
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <XCircle className="h-12 w-12 mx-auto mb-4 text-destructive" />
              <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
              <p className="text-muted-foreground">
                You don't have admin privileges to access this panel
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Settings className="h-8 w-8" />
              Admin Panel
            </h1>
            <p className="text-muted-foreground">
              Manage trading pairs and platform settings
            </p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="wallet" size="lg">
                <Plus className="h-4 w-4 mr-2" />
                Add Trading Pair
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle>Add New Trading Pair</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="base">Base Token Address</Label>
                    <Input
                      id="base"
                      placeholder="0x..."
                      value={newPair.base}
                      onChange={(e) => setNewPair(prev => ({ ...prev, baseToken: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="baseSymbol">Base Symbol</Label>
                    <Input
                      id="baseSymbol"
                      placeholder="ETH"
                      value={newPair.baseSymbol}
                      onChange={(e) => setNewPair(prev => ({ ...prev, baseSymbol: e.target.value }))}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="quote">Quote Token Address</Label>
                    <Input
                      id="quote"
                      placeholder="0x..."
                      value={newPair.quote}
                      onChange={(e) => setNewPair(prev => ({ ...prev, quote: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quoteSymbol">Quote Symbol</Label>
                    <Input
                      id="quoteSymbol"
                      placeholder="USDC"
                      value={newPair.quoteSymbol}
                      onChange={(e) => setNewPair(prev => ({ ...prev, quoteSymbol: e.target.value }))}
                    />
                  </div>
                </div>

                <Button onClick={handleAddPair} variant="buy" className="w-full">
                  Add Trading Pair
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Trading Pairs Management</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-16 bg-muted/30 rounded animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {pairs.map((pair) => (
                  <div
                    key={pair.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border bg-muted/20"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${
                        pair.isActive ? 'bg-buy' : 'bg-muted-foreground'
                      }`} />
                      <div>
                        <div className="font-semibold text-lg">
                          {pair.baseSymbol}/{pair.quoteSymbol}
                        </div>
                        <div className="text-sm text-muted-foreground font-mono">
                          {pair.base.slice(0, 10)}...{pair.base.slice(-4)} / 
                          {pair.quote.slice(0, 10)}...{pair.quote.slice(-4)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-mono font-semibold">
                          {/* ${parseFloat(pair.lastPrice).toFixed(6)} */}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {/* Vol: {parseFloat(pair.volume24h).toLocaleString()} */}
                        </div>
                      </div>
                      
                      <Button
                        variant={pair.isActive ? "destructive" : "buy"}
                        size="sm"
                        onClick={() => handleTogglePair(pair.id, pair.isActive)}
                      >
                        {pair.isActive ? (
                          <>
                            <XCircle className="h-4 w-4 mr-2" />
                            Deactivate
                          </>
                        ) : (
                          <>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Activate
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Admin;
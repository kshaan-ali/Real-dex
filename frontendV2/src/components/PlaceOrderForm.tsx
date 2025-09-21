import { useEffect, useState } from 'react';
import { DollarSign } from 'lucide-react';
import { BrowserProvider, Contract, ethers } from 'ethers';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';
import { useAppKitAccount, useAppKitProvider } from '@reown/appkit/react';
import { pairs } from '@/config/pair';
import { PairData } from '@/lib/socket';
import { deployments } from '@/config/addresses';
import { mockErc20Artifact, OrderbookArtifact, VaultArtifacts } from '@/config/abis';

interface PlaceOrderFormProps {
  pairId: string | null;
  lastPrice?: string;
}

const PlaceOrderForm = ({ pairId, lastPrice }: PlaceOrderFormProps) => {
  const { address, isConnected } = useAppKitAccount();
  const { walletProvider } = useAppKitProvider("eip155");

  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy');
  const [price, setPrice] = useState(lastPrice || '');
  const [amount, setAmount] = useState('');
  const [pair, setPair] = useState<PairData | null>(null);

  useEffect(() => {
    console.log('PlaceOrderForm pairId prop:', pairId);
    if (!pairId) {
      setPair(null);
      return;
    }
    const found = pairs.find((p) => p.id === pairId) || null;
    setPair(found);
  }, [pairId]);

  const handlePlaceOrder = async () => {
    if (!isConnected) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet to place orders",
        variant: "destructive",
      });
      return;
    }

    if (!pair || !price || !amount) {
      toast({
        title: "Invalid order",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    try {
      const ethersProvider = new BrowserProvider(walletProvider as any);
      const signer = await ethersProvider.getSigner();

      const base = new Contract(pair.base, mockErc20Artifact.abi, signer);
      const quote = new Contract(pair.quote, mockErc20Artifact.abi, signer);
      const orderbook = new Contract(deployments.monad.contracts.Orderbook, OrderbookArtifact.abi, signer);
      const vault = new Contract(deployments.monad.contracts.Vault, VaultArtifacts.abi, signer);

      const tx = await orderbook.placeOrder(
        pair.base,
        pair.quote,
        orderType === 'buy',
        ethers.parseUnits(price, pair.quoteDecimals),
        ethers.parseUnits(amount, pair.baseDecimals)
      );

      const receipt = await tx.wait();
      if (receipt.status !== 1) {
        toast({
          title: "Tx failed",
          description: `Transaction failed with status ${receipt.status}`,
        });
      } else {
        toast({
          title: "Order placed",
          description: `${orderType.toUpperCase()} ${amount} at ${price}`,
        });
      }

      setPrice('');
      setAmount('');
    } catch (error) {
      console.error('Failed to place order:', error);
      toast({
        title: "Order failed",
        description: "Failed to place order. Please try again.",
        variant: "destructive",
      });
    }
  };

  const calculateTotal = () => {
    if (!price || !amount) return '0.00';
    return (parseFloat(price) * parseFloat(amount)).toFixed(6);
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <DollarSign className="h-5 w-5" />
          Place Order
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Tabs value={orderType} onValueChange={(v) => setOrderType(v as 'buy' | 'sell')}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="buy" className="data-[state=active]:bg-buy/20 data-[state=active]:text-buy">Buy</TabsTrigger>
            <TabsTrigger value="sell" className="data-[state=active]:bg-sell/20 data-[state=active]:text-sell">Sell</TabsTrigger>
          </TabsList>

          <TabsContent value="buy" className="space-y-4">
            <OrderFormContent
              orderType="buy"
              price={price}
              amount={amount}
              lastPrice={lastPrice}
              onPriceChange={setPrice}
              onAmountChange={setAmount}
              onPlaceOrder={handlePlaceOrder}
              isLoading={false}
              isConnected={isConnected}
              calculateTotal={calculateTotal}
              pair={pair}
            />
          </TabsContent>

          <TabsContent value="sell" className="space-y-4">
            <OrderFormContent
              orderType="sell"
              price={price}
              amount={amount}
              lastPrice={lastPrice}
              onPriceChange={setPrice}
              onAmountChange={setAmount}
              onPlaceOrder={handlePlaceOrder}
              isLoading={false}
              isConnected={isConnected}
              calculateTotal={calculateTotal}
              pair={pair}
            />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

interface OrderFormContentProps {
  orderType: 'buy' | 'sell';
  price: string;
  amount: string;
  lastPrice?: string;
  onPriceChange: (value: string) => void;
  onAmountChange: (value: string) => void;
  onPlaceOrder: () => void;
  isLoading: boolean;
  isConnected: boolean;
  calculateTotal: () => string;
  pair: PairData | null;
}

const OrderFormContent = ({
  orderType,
  price,
  amount,
  onPriceChange,
  onAmountChange,
  onPlaceOrder,
  isLoading,
  isConnected,
  calculateTotal,
  pair
}: OrderFormContentProps) => {
  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="price" className="text-sm font-medium">Price</Label>
        <div className="relative">
          <Input
            id="price"
            type="number"
            placeholder="0.000000"
            value={price}
            onChange={(e) => onPriceChange(e.target.value)}
            className="font-mono pr-12"
            step="0.000001"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            {pair?.quoteSymbol}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount" className="text-sm font-medium">Amount</Label>
        <Input
          id="amount"
          type="number"
          placeholder="0.0000"
          value={amount}
          onChange={(e) => onAmountChange(e.target.value)}
          className="font-mono"
          step="0.0001"
        />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Total</span>
          <span className="font-mono font-medium">{calculateTotal()} USD</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Fee (0.1%)</span>
          <span className="font-mono">{(parseFloat(calculateTotal()) * 0.001).toFixed(6)} USD</span>
        </div>
      </div>

      <Button
        onClick={onPlaceOrder}
        disabled={!isConnected || isLoading || !price || !amount}
        variant={orderType}
        size="lg"
        className="w-full"
      >
        {isLoading
          ? 'Placing Order...'
          : !isConnected
          ? 'Connect Wallet'
          : `${orderType === 'buy' ? 'Buy' : 'Sell'} ${pair?.baseSymbol ?? 'Asset'}`}
      </Button>
    </>
  );
};

export default PlaceOrderForm;

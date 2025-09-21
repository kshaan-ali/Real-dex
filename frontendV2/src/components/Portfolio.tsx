import { useEffect, useState, useCallback } from "react";
import { Wallet, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BrowserProvider, Contract, ethers } from "ethers";
import { PairData } from "@/lib/socket";
import { pairs } from "@/config/pair";
import { mockErc20Artifact, VaultArtifacts } from "@/config/abis";
import { useAppKitAccount, useAppKitProvider } from "@reown/appkit/react";
import { deployments } from "@/config/addresses";
import { useToast } from "@/components/ui/use-toast";

const Portfolio = ({ pairId }: { pairId: string | null }) => {
  const { address } = useAppKitAccount();
  const { walletProvider } = useAppKitProvider("eip155");
  const { toast } = useToast();

  const [pair, setPair] = useState<PairData | null>(null);
  const [showBalances, setShowBalances] = useState(true);
  const [selectedToken, setSelectedToken] = useState<"base" | "quote">("base");
  const [depositAmount, setDepositAmount] = useState("");
  const [baseBalance, setBaseBalance] = useState("0");
  const [quoteBalance, setQuoteBalance] = useState("0");

  // ⬇️ Encapsulated balance fetcher so we can call it after deposit
  const fetchPairData = useCallback(async () => {
    if (!pairId || !walletProvider || !address) return;

    try {
      const ethersProvider = new BrowserProvider(walletProvider as any);
      const signer = await ethersProvider.getSigner();

      const found = pairs.find((p) => p.id === pairId);
      if (!found) return;

      const vault = new Contract(
        deployments.monad.contracts.Vault,
        VaultArtifacts.abi,
        signer
      );

      const baseBal = await vault.balances(address, found.base).catch(() => 0n);
      const quoteBal = await vault.balances(address, found.quote).catch(() => 0n);

      setBaseBalance(ethers.formatUnits(baseBal, found.baseDecimals));
      setQuoteBalance(ethers.formatUnits(quoteBal, found.quoteDecimals));
      setPair(found);
    } catch (err) {
      console.error("Error fetching balances:", err);
    }
  }, [pairId, walletProvider, address]);

  useEffect(() => {
    fetchPairData();
  }, [fetchPairData]);

  const truncateDecimals = (value: string, decimals: number = 4) => {
    if (!value.includes(".")) return value;
    const [int, frac] = value.split(".");
    return `${int}.${frac.slice(0, decimals)}`;
  };

  const handleDeposit = async () => {
    if (!pair || !walletProvider) return;

    try {
      const ethersProvider = new BrowserProvider(walletProvider as any);
      const signer = await ethersProvider.getSigner();

      const tokenAddress = selectedToken === "base" ? pair.base : pair.quote;
      const token = new Contract(tokenAddress, mockErc20Artifact.abi, signer);
      const vault = new Contract(deployments.monad.contracts.Vault, VaultArtifacts.abi, signer);

      const amount = ethers.parseUnits(
        depositAmount,
        selectedToken === "base" ? pair.baseDecimals : pair.quoteDecimals
      );

      // Step 1: Approve
      toast({
        title: "Approval in progress",
        description: `Approving ${depositAmount} ${selectedToken === "base" ? pair.baseSymbol : pair.quoteSymbol}...`,
      });
      const approveTx = await token.approve(deployments.monad.contracts.Vault, amount);
      await approveTx.wait();

      // Step 2: Deposit
      toast({
        title: "Deposit in progress",
        description: `Depositing ${depositAmount} ${selectedToken === "base" ? pair.baseSymbol : pair.quoteSymbol}...`,
      });
      const depositTx = await vault.deposit(tokenAddress, amount);
      await depositTx.wait();

      toast({ title: "Deposit successful", description: "Funds deposited into vault." });

      // ⬇️ Auto-refresh balances after deposit
      await fetchPairData();
    } catch (err: any) {
      toast({ title: "Transaction failed", description: err.message, variant: "destructive" });
      console.error("Deposit error:", err);
    }
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Wallet className="h-5 w-5" /> Portfolio
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={() => setShowBalances(!showBalances)}>
            {showBalances ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </div>
      </CardHeader>

      {pair && (
        <CardContent className="space-y-3">
          {/* Base Balance */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-sm font-bold">
                {pair.baseSymbol.slice(0, 2)}
              </div>
              <div className="font-semibold">{pair.baseSymbol}</div>
            </div>
            <div className="font-mono font-semibold">
              {showBalances ? truncateDecimals(baseBalance, 4) : "••••"}
            </div>
          </div>

          {/* Quote Balance */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-sm font-bold">
                {pair.quoteSymbol.slice(0, 2)}
              </div>
              <div className="font-semibold">{pair.quoteSymbol}</div>
            </div>

            <div className="font-mono font-semibold">
              {showBalances ? truncateDecimals(quoteBalance, 4) : "••••"}
            </div>
          </div>

          {/* Deposit Section */}
          <div className="space-y-3 pt-4 border-t border-border">
            <Select value={selectedToken} onValueChange={(val: "base" | "quote") => setSelectedToken(val)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Token" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="base">{pair.baseSymbol}</SelectItem>
                <SelectItem value="quote">{pair.quoteSymbol}</SelectItem>
              </SelectContent>
            </Select>

            <Input
              type="number"
              placeholder={`Deposit ${selectedToken === "base" ? pair.baseSymbol : pair.quoteSymbol}`}
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
            />

            <div className="grid grid-cols-2 gap-2">
              <Button onClick={handleDeposit} variant="outline" size="sm" className="text-xs">
                Deposit
              </Button>
              <Button variant="outline" size="sm" className="text-xs">
                Withdraw
              </Button>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default Portfolio;

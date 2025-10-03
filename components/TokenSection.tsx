import { useState } from "react";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Spinner } from "./ui/spinner";
import { MODULE_ADDRESS } from "@/constants";
import toast from "react-hot-toast";

export function TokenSection() {
  const { signAndSubmitTransaction } = useWallet();
  const [loading, setLoading] = useState<string | null>(null);
  const [mintAmount, setMintAmount] = useState("100");

  const createResortToken = async () => {
    setLoading("create-resort");
    try {
      const transaction = {
        data: {
          function: `${MODULE_ADDRESS}::launchpad::create_fa`,
          functionArguments: [
            "10000000000000", // 10M max supply (with 6 decimals)
            "Resort Token",
            "RESORT",
            "6",
            "https://example.com/resort-icon.png",
            "https://resortmaker.com",
            "0", // no mint fee
            "0", // no pre-mint
            null, // no mint limit
          ],
        },
      };

      const response = await signAndSubmitTransaction(transaction as any);
      console.log("✅ RESORT token created:", response);
      toast.success("RESORT token created successfully! Check console for details.");
    } catch (error) {
      console.error("❌ Error creating RESORT token:", error);
      alert("Error creating RESORT token: " + (error as Error).message);
    } finally {
      setLoading(null);
    }
  };

  const createTimeToken = async () => {
    setLoading("create-time");
    try {
      const transaction = {
        data: {
          function: `${MODULE_ADDRESS}::launchpad::create_fa`,
          functionArguments: [
            null, // unlimited supply
            "Time Token",
            "TIME",
            "6",
            "https://example.com/time-icon.png",
            "https://resortmaker.com",
            "0", // no mint fee
            "0", // no pre-mint
            null, // no mint limit
          ],
        },
      };

      const response = await signAndSubmitTransaction(transaction as any);
      console.log("✅ TIME token created:", response);
      toast.success("TIME token created successfully! Check console for details.");
    } catch (error) {
      console.error("❌ Error creating TIME token:", error);
      alert("Error creating TIME token: " + (error as Error).message);
    } finally {
      setLoading(null);
    }
  };

  const mintResortTokens = async () => {
    if (!mintAmount || parseFloat(mintAmount) <= 0) {
      alert("Please enter a valid mint amount");
      return;
    }

    setLoading("mint-resort");
    try {
      // You'll need to replace this with the actual RESORT token object address
      const tokenAddress = prompt("Enter RESORT token object address (from create transaction):");
      if (!tokenAddress) return;

      const transaction = {
        data: {
          function: `${MODULE_ADDRESS}::launchpad::mint_fa`,
          functionArguments: [
            tokenAddress,
            (parseFloat(mintAmount) * 1_000_000).toString(), // Convert to smallest units
          ],
        },
      };

      const response = await signAndSubmitTransaction(transaction as any);
      console.log("✅ RESORT tokens minted:", response);
      toast.success(`${mintAmount} RESORT tokens minted successfully!`);
    } catch (error) {
      console.error("❌ Error minting RESORT tokens:", error);
      alert("Error minting RESORT tokens: " + (error as Error).message);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6">
      {/* Create Tokens */}
      <Card>
        <CardHeader>
          <CardTitle>Create Tokens</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={createResortToken}
            disabled={loading === "create-resort"}
            className="w-full"
            variant="outline"
          >
            {loading === "create-resort" ? (
              <>
                <Spinner className="mr-2" />
                Creating RESORT Token...
              </>
            ) : (
              "Create RESORT Token"
            )}
          </Button>

          <Button onClick={createTimeToken} disabled={loading === "create-time"} className="w-full" variant="outline">
            {loading === "create-time" ? (
              <>
                <Spinner className="mr-2" />
                Creating TIME Token...
              </>
            ) : (
              "Create TIME Token"
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Mint Tokens */}
      <Card>
        <CardHeader>
          <CardTitle>Mint RESORT Tokens</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Amount to Mint</label>
            <Input
              type="number"
              value={mintAmount}
              onChange={(e) => setMintAmount(e.target.value)}
              placeholder="100"
              min="1"
              className="bg-black text-white"
            />
          </div>

          <Button onClick={mintResortTokens} disabled={loading === "mint-resort"} className="w-full" variant="outline">
            {loading === "mint-resort" ? (
              <>
                <Spinner className="mr-2" />
                Minting...
              </>
            ) : (
              `Mint ${mintAmount} RESORT Tokens`
            )}
          </Button>

          <p className="text-sm text-gray-600">💡 You'll need the token object address from the create transaction</p>
        </CardContent>
      </Card>
    </div>
  );
}

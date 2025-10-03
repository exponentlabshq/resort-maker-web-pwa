import { useState, useEffect } from "react";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Spinner } from "./ui/spinner";
import { MODULE_ADDRESS, RESORT_TOKEN_ADDRESS, TIME_TOKEN_ADDRESS } from "@/constants";
import { getUserStakingInfo, StakingInfo } from "@/view-functions/getStakingInfo";
import { getAllResorts, ResortInfo } from "@/view-functions/getAllResorts";
import { getUserTokenBalances, TokenBalances } from "@/view-functions/getTokenBalances";

export function StakingSection() {
  const { account, signAndSubmitTransaction } = useWallet();
  const [loading, setLoading] = useState<string | null>(null);
  const [stakingInfo, setStakingInfo] = useState<StakingInfo>({ totalStaked: 0, pendingRewards: 0 });
  const [tokenBalances, setTokenBalances] = useState<TokenBalances>({ resortBalance: 0, timeBalance: 0 });
  const [resorts, setResorts] = useState<ResortInfo[]>([]);
  const [selectedResort, setSelectedResort] = useState<number>(1);
  const [stakeAmount, setStakeAmount] = useState("100");
  const [resortTokenAddress, setResortTokenAddress] = useState(RESORT_TOKEN_ADDRESS);
  const [timeTokenAddress, setTimeTokenAddress] = useState(TIME_TOKEN_ADDRESS);

  const loadStakingInfo = async () => {
    if (!account) return;
    try {
      const info = await getUserStakingInfo(account.address);
      setStakingInfo(info);

      const balances = await getUserTokenBalances(account.address);
      setTokenBalances(balances);
    } catch (error) {
      console.error("Error loading staking info:", error);
    }
  };

  const loadResorts = async () => {
    try {
      const resortsData = await getAllResorts();
      setResorts(resortsData);
    } catch (error) {
      console.error("Error loading resorts:", error);
    }
  };

  useEffect(() => {
    loadStakingInfo();
    loadResorts();
  }, [account]);

  const setupTokens = async () => {
    if (!resortTokenAddress || !timeTokenAddress) {
      alert("Please enter both token addresses");
      return;
    }

    setLoading("setup");
    try {
      // Set RESORT token
      const resortTx = {
        data: {
          function: `${MODULE_ADDRESS}::resort_staking::set_resort_token`,
          functionArguments: [resortTokenAddress],
        },
      };

      await signAndSubmitTransaction(resortTx);
      console.log("✅ RESORT token set");

      // Set TIME token
      const timeTx = {
        data: {
          function: `${MODULE_ADDRESS}::resort_staking::set_time_token`,
          functionArguments: [timeTokenAddress],
        },
      };

      await signAndSubmitTransaction(timeTx);
      console.log("✅ TIME token set");

      alert("Tokens configured successfully!");
    } catch (error) {
      console.error("❌ Error setting up tokens:", error);
      alert("Error setting up tokens: " + (error as Error).message);
    } finally {
      setLoading(null);
    }
  };

  const stakeInResort = async () => {
    if (!stakeAmount || parseFloat(stakeAmount) <= 0) {
      alert("Please enter a valid stake amount");
      return;
    }

    setLoading("stake");
    try {
      const transaction = {
        data: {
          function: `${MODULE_ADDRESS}::resort_staking::stake_in_resort`,
          functionArguments: [
            selectedResort.toString(),
            (parseFloat(stakeAmount) * 1_000_000).toString(), // Convert to smallest units
          ],
        },
      };

      const response = await signAndSubmitTransaction(transaction);
      console.log("✅ Staked in resort:", response);
      alert(`Staked ${stakeAmount} RESORT tokens in resort ${selectedResort}!`);

      // Reload staking info
      setTimeout(loadStakingInfo, 2000);
    } catch (error) {
      console.error("❌ Error staking:", error);
      alert("Error staking: " + (error as Error).message);
    } finally {
      setLoading(null);
    }
  };

  const claimRewards = async () => {
    setLoading("claim");
    try {
      const transaction = {
        data: {
          function: `${MODULE_ADDRESS}::resort_staking::claim_rewards`,
          functionArguments: [],
        },
      };

      const response = await signAndSubmitTransaction(transaction);
      console.log("✅ Rewards claimed:", response);
      alert("Rewards claimed successfully!");

      // Reload staking info
      setTimeout(loadStakingInfo, 2000);
    } catch (error) {
      console.error("❌ Error claiming rewards:", error);
      alert("Error claiming rewards: " + (error as Error).message);
    } finally {
      setLoading(null);
    }
  };

  const unstakeAll = async () => {
    if (
      !confirm("Are you sure you want to unstake all your RESORT tokens? This will also claim all pending rewards.")
    ) {
      return;
    }

    setLoading("unstake");
    try {
      const transaction = {
        data: {
          function: `${MODULE_ADDRESS}::resort_staking::unstake`,
          functionArguments: [],
        },
      };

      const response = await signAndSubmitTransaction(transaction);
      console.log("✅ Unstaked successfully:", response);
      alert("Unstaked successfully! Your RESORT tokens and TIME rewards have been returned to your wallet.");

      // Reload staking info
      setTimeout(loadStakingInfo, 2000);
    } catch (error) {
      console.error("❌ Error unstaking:", error);
      alert("Error unstaking: " + (error as Error).message);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Staking Actions */}
      <div className="space-y-6">
        {/* Setup */}
        <Card>
          <CardHeader>
            <CardTitle>Setup Staking Contract</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">RESORT Token Address</label>
              <Input
                type="text"
                value={resortTokenAddress}
                onChange={(e) => setResortTokenAddress(e.target.value)}
                placeholder="0x..."
                className="font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">TIME Token Address</label>
              <Input
                type="text"
                value={timeTokenAddress}
                onChange={(e) => setTimeTokenAddress(e.target.value)}
                placeholder="0x..."
                className="font-mono text-sm"
              />
            </div>

            <Button onClick={setupTokens} disabled={loading === "setup"} className="w-full" variant="outline">
              {loading === "setup" ? (
                <>
                  <Spinner className="mr-2" />
                  Setting up...
                </>
              ) : (
                "Configure Token Addresses"
              )}
            </Button>
            <p className="text-sm text-gray-600">💡 Sets the token addresses in the staking contract</p>
          </CardContent>
        </Card>

        {/* Stake */}
        <Card>
          <CardHeader>
            <CardTitle>Stake RESORT Tokens</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Select Resort</label>
              <select
                value={selectedResort}
                onChange={(e) => setSelectedResort(parseInt(e.target.value))}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                {resorts.map((_, index) => (
                  <option key={index + 1} value={index + 1}>
                    Resort #{index + 1} - {resorts[index]?.name || "Unknown"}
                  </option>
                ))}
                {resorts.length === 0 && <option value={1}>Resort #1 (Create resorts first)</option>}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Amount to Stake</label>
              <Input
                type="number"
                value={stakeAmount}
                onChange={(e) => setStakeAmount(e.target.value)}
                placeholder="100"
                min="1"
              />
            </div>

            <Button onClick={stakeInResort} disabled={loading === "stake"} className="w-full">
              {loading === "stake" ? (
                <>
                  <Spinner className="mr-2" />
                  Staking...
                </>
              ) : (
                `Stake ${stakeAmount} RESORT`
              )}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Staking Info & Rewards */}
      <div className="space-y-6">
        {/* Portfolio */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Your Staking Portfolio
              <Button onClick={loadStakingInfo} variant="outline" size="sm">
                Refresh
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{tokenBalances.resortBalance}</div>
                <div className="text-sm text-gray-600">RESORT Balance</div>
              </div>

              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{tokenBalances.timeBalance.toFixed(4)}</div>
                <div className="text-sm text-gray-600">TIME Balance</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <div className="text-xl font-bold text-purple-600">{stakingInfo.totalStaked}</div>
                <div className="text-sm text-gray-600">RESORT Staked</div>
              </div>

              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <div className="text-xl font-bold text-orange-600">{stakingInfo.pendingRewards.toFixed(4)}</div>
                <div className="text-sm text-gray-600">TIME Pending</div>
              </div>
            </div>

            <div className="space-y-2">
              {/* <Button
                onClick={claimRewards}
                disabled={loading === "claim" || stakingInfo.pendingRewards === 0}
                className="w-full"
              >
                {loading === "claim" ? (
                  <>
                    <Spinner className="mr-2" />
                    Claiming...
                  </>
                ) : (
                  "Claim TIME Rewards"
                )}
              </Button> */}

              <Button
                onClick={unstakeAll}
                disabled={loading === "unstake" || stakingInfo.totalStaked === 0}
                variant="default"
                className="w-full"
              >
                {loading === "unstake" ? (
                  <>
                    <Spinner className="mr-2" />
                    Unstaking...
                  </>
                ) : (
                  "Unstake All & Claim Rewards"
                )}
              </Button>
            </div>

            <p className="text-xs text-gray-500 text-center">💡 Earn $TIME while you stake $RESORT</p>
          </CardContent>
        </Card>

        {/* Available Resorts */}
        <Card>
          <CardHeader>
            <CardTitle>Available Resorts</CardTitle>
          </CardHeader>
          <CardContent>
            {resorts.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No resorts available. Create some first!</p>
            ) : (
              <div className="space-y-3">
                {resorts.map((resort, index) => (
                  <div
                    key={index}
                    className={`border rounded-lg p-3 cursor-pointer transition-colors ${
                      selectedResort === index + 1
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setSelectedResort(index + 1)}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">
                          #{index + 1} {resort.name}
                        </h4>
                        <p className="text-sm text-gray-600">{resort.location}</p>
                      </div>
                      <div className="text-right text-sm">
                        <div>Min: {resort.minimumInvestment}</div>
                        <div className="text-gray-500">
                          {resort.currentInvestment}/{resort.totalInvestmentNeeded}
                        </div>
                      </div>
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
}

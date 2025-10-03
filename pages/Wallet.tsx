import { Copy, Gift, Wallet as WalletIcon, RefreshCw, LogOut } from "lucide-react";
import { useStaking } from "../hooks/useStaking";
import { useNavigate } from "react-router-dom";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { useQueryClient } from "@tanstack/react-query";
import { SimpleWalletSelector } from "../components/SimpleWalletSelector";
import { claimRewards } from "../entry-functions/claim_rewards";
import { unstakeAll } from "../entry-functions/unstake";
import { useState } from "react";
import { NumberTicker } from "../components/ui/number-ticker";
import toast from "react-hot-toast";

function Wallet() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { connected, account, signAndSubmitTransaction, disconnect } = useWallet();
  const { stakingInfo, tokenBalances, loading, refetch } = useStaking();
  const [claiming, setClaiming] = useState(false);
  const [unstaking, setUnstaking] = useState(false);

  function copyWalletAddress() {
    if (account?.address) {
      navigator.clipboard.writeText(account.address.toString());
      toast.success("Address copied to clipboard!");
    }
  }

  async function handleClaimRewards() {
    if (!connected || stakingInfo.pendingRewards === 0) return;

    setClaiming(true);
    try {
      await signAndSubmitTransaction(claimRewards());
      toast.success("Rewards claimed successfully!");
      // Invalidate all related queries to refetch fresh data
      await queryClient.invalidateQueries({ queryKey: ["staking"] });
      await queryClient.invalidateQueries({ queryKey: ["userStakedResorts"] });
    } catch (error) {
      console.error("Error claiming rewards:", error);
      alert("Error claiming rewards: " + (error as Error).message);
    } finally {
      setClaiming(false);
    }
  }

  async function handleUnstakeAll() {
    if (
      !confirm(
        "Are you sure you want to unstake all your RESORT tokens from all resorts? This will also claim all pending rewards.",
      )
    ) {
      return;
    }

    setUnstaking(true);
    try {
      await signAndSubmitTransaction(unstakeAll());
      toast.success("Unstaked successfully! Your RESORT tokens and TIME rewards have been returned to your wallet.");
      // Invalidate all related queries to refetch fresh data
      await queryClient.invalidateQueries({ queryKey: ["staking"] });
      await queryClient.invalidateQueries({ queryKey: ["userStakedResorts"] });
      await queryClient.invalidateQueries({ queryKey: ["userInvestedResorts"] });
    } catch (error) {
      console.error("Error unstaking:", error);
      alert("Error unstaking: " + (error as Error).message);
    } finally {
      setUnstaking(false);
    }
  }

  // If not connected, show wallet connection prompt
  if (!connected || !account) {
    return (
      <div className="flex-1 bg-background-0 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-background-100 rounded-2xl p-8 text-center border border-background-300">
          <WalletIcon className="w-16 h-16 text-primary-500 mx-auto mb-4" />
          <h2 className="text-typography-950 text-2xl font-semibold mb-2">Connect Your Wallet</h2>
          <p className="text-typography-600 mb-6">
            Connect your Aptos wallet to view your portfolio and manage investments
          </p>
          <SimpleWalletSelector />
        </div>
      </div>
    );
  }

  const totalStakedValue = stakingInfo.totalStaked; // In RESORT tokens

  return (
    <div className="flex-1 bg-background-0 pb-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="px-6 pt-16 pb-8 relative">
          <div className="flex justify-between items-center mb-8 animate-[fadeIn_0.5s_ease-out]">
            <h1 className="text-[rgb(187,218,80)] text-5xl tracking-wide font-clash font-bold">Wallet</h1>
            <button
              onClick={() => refetch()}
              disabled={loading}
              className="p-2 rounded-lg bg-background-100 hover:bg-background-200 transition-all duration-300 border border-background-300 hover:scale-105 active:scale-95"
            >
              <RefreshCw
                className={`w-5 h-5 text-typography-900 transition-transform ${loading ? "animate-spin" : ""}`}
              />
            </button>
          </div>

          <div className="flex flex-col items-center animate-[slideUp_0.6s_ease-out]">
            <p className="text-typography-500 text-sm mb-2">Total Staked Value</p>
            <h2 className="text-typography-950 text-4xl font-clash mb-2">
              <NumberTicker value={totalStakedValue} decimals={2} className="inline-block" />{" "}
              <span className="text-primary-500">RESORT</span>
            </h2>
            {stakingInfo.pendingRewards > 0 && (
              <p className="text-success-500 text-sm font-medium animate-pulse">
                +<NumberTicker value={stakingInfo.pendingRewards} decimals={4} /> TIME pending
              </p>
            )}
          </div>
        </div>

        {/* Token Balances */}
        <div className="px-6 mb-8">
          <div className="rounded-2xl p-6 flex flex-col gap-5 shadow-sm border border-background-200 bg-gradient-to-br from-background-50 to-background-100 animate-[slideUp_0.7s_ease-out]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-100 rounded-lg">
                  <WalletIcon className="text-primary-600" size={20} />
                </div>
                <h3 className="text-typography-950 text-lg font-semibold">Your Tokens</h3>
              </div>
            </div>

            {/* Token Balances Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary-50 rounded-xl p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg border border-primary-200/30">
                <p className="text-typography-600 text-sm mb-1">RESORT Balance</p>
                <p className="text-primary-600 text-2xl font-bold">
                  <NumberTicker value={tokenBalances.resortBalance} decimals={0} />
                </p>
              </div>
              <div className="bg-success-50 rounded-xl p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg border border-success-200/30">
                <p className="text-typography-600 text-sm mb-1">TIME Balance</p>
                <p className="text-success-600 text-2xl font-bold">
                  <NumberTicker value={tokenBalances.timeBalance} decimals={4} />
                </p>
              </div>
            </div>

            {/* Staking Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-background-50 rounded-xl p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg border border-background-300/30">
                <p className="text-typography-600 text-sm mb-1">Staked</p>
                <p className="text-typography-950 text-xl font-bold">
                  <NumberTicker value={stakingInfo.totalStaked} decimals={0} />
                </p>
              </div>
              <div className="bg-background-50 rounded-xl p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg border border-background-300/30">
                <p className="text-typography-600 text-sm mb-1">Pending Rewards</p>
                <p className="text-warning-600 text-xl font-bold">
                  <NumberTicker value={stakingInfo.pendingRewards} decimals={4} />
                </p>
              </div>
            </div>

            {/* Wallet Address */}
            <div className="flex flex-col gap-1">
              <p className="text-typography-600 text-sm">Wallet Address</p>
              <div className="flex items-center gap-2 bg-background-50 rounded-lg p-3 transition-all duration-300 hover:bg-background-100">
                <p className="text-typography-950 font-mono text-sm flex-1 truncate">
                  {account.address.toString().slice(0, 10)}...{account.address.toString().slice(-8)}
                </p>
                <button
                  onClick={copyWalletAddress}
                  className="p-1 hover:bg-background-200 rounded transition-all duration-200 hover:scale-110 active:scale-95"
                >
                  <Copy className="text-typography-600" size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-6 pb-8 flex flex-col gap-4 animate-[slideUp_0.8s_ease-out]">
          {stakingInfo.pendingRewards > 0 && (
            <button
              onClick={handleClaimRewards}
              disabled={claiming}
              className="w-full bg-success-500 rounded-2xl h-14 hover:bg-success-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transform"
            >
              <div className="flex items-center justify-center gap-2">
                {claiming ? (
                  <RefreshCw className="text-white animate-spin" size={20} />
                ) : (
                  <Gift className="text-white" size={20} />
                )}
                <span className="text-white font-semibold text-base">
                  {claiming ? "Claiming..." : `Claim ${stakingInfo.pendingRewards.toFixed(4)} TIME Rewards`}
                </span>
              </div>
            </button>
          )}

          {stakingInfo.totalStaked > 0 && (
            <button
              onClick={handleUnstakeAll}
              disabled={unstaking}
              className="w-full bg-red-600 rounded-2xl h-14 hover:bg-red-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transform"
            >
              <div className="flex items-center justify-center gap-2">
                {unstaking ? (
                  <RefreshCw className="text-white animate-spin" size={20} />
                ) : (
                  <LogOut className="text-white" size={20} />
                )}
                <span className="text-white font-semibold text-base">
                  {unstaking ? "Unstaking..." : "Unstake All & Claim Rewards"}
                </span>
              </div>
            </button>
          )}

          <button
            onClick={() => {
              disconnect();
              navigate("/onboarding");
            }}
            className="w-full bg-background-200 rounded-2xl h-14 hover:bg-background-300 transition-all duration-300 border border-background-300 hover:scale-[1.02] active:scale-[0.98] transform"
          >
            <div className="flex items-center justify-center gap-2">
              <LogOut className="text-typography-900" size={20} />
              <span className="text-typography-900 font-semibold text-base">Disconnect Wallet</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Wallet;

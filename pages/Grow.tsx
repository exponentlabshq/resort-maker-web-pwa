import { Plus, RefreshCw, TrendingUp, Coins, Award, Wallet, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { useStaking } from "../hooks/useStaking";
import { useUserStakedResorts } from "../hooks/useUserStakedResorts";
import { SimpleWalletSelector } from "../components/SimpleWalletSelector";
import InvestmentGoalCard from "../components/InvestmentGoalCard";
import { NumberTicker } from "../components/ui/number-ticker";

function Grow() {
  const navigate = useNavigate();
  const { connected } = useWallet();
  const { stakingInfo, tokenBalances, loading: stakingLoading, refetch: refetchStaking } = useStaking();
  const { stakedResorts, loading: resortsLoading, refetch: refetchResorts } = useUserStakedResorts();

  function handleInvestmentPress(resortId: number) {
    navigate(`/property/${resortId}`);
  }

  function refetch() {
    refetchStaking();
    refetchResorts();
  }

  // If not connected, show wallet connection prompt
  if (!connected) {
    return (
      <div className="flex-1 bg-background-0 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-background-100 rounded-2xl p-8 text-center border border-background-300">
          <h2 className="text-typography-950 text-2xl font-semibold mb-2">Connect Your Wallet</h2>
          <p className="text-typography-600 mb-6">Connect your Aptos wallet to view your portfolio</p>
          <SimpleWalletSelector />
        </div>
      </div>
    );
  }

  const loading = stakingLoading || resortsLoading;

  return (
    <div className="flex-1 bg-background-0 pb-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="px-6 pt-16 pb-8 relative">
          <div className="flex justify-between items-center mb-8 animate-[fadeIn_0.5s_ease-out]">
            <div>
              <h1 className="text-[rgb(187,218,80)] text-5xl tracking-wide font-clash font-bold mb-2">Portfolio</h1>
              <p className="text-typography-600">Track your DeFi investments & yield</p>
            </div>
            <button
              onClick={refetch}
              disabled={loading}
              className="p-2 rounded-lg bg-background-100 hover:bg-background-200 transition-all duration-300 border border-background-300 hover:scale-105 active:scale-95"
            >
              <RefreshCw
                className={`w-5 h-5 text-typography-900 transition-transform ${loading ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </div>

        <div className="px-6 pb-20 flex flex-col gap-6">
          {/* Total Value Locked Card */}
          <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-6 shadow-lg animate-[slideUp_0.6s_ease-out] hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl h-12 w-12 flex items-center justify-center">
                <TrendingUp className="text-white h-6 w-6" />
              </div>
              <div>
                <p className="text-white/80 text-sm font-medium">Total Value Locked</p>
                <p className="text-white text-3xl font-bold">
                  <NumberTicker value={stakingInfo.totalStaked} decimals={0} />
                </p>
                <p className="text-white/90 text-xs font-semibold">RESORT</p>
              </div>
            </div>

            <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-xl p-4 mt-3">
              <div className="flex items-center gap-2">
                <Coins className="text-white/80 h-5 w-5" />
                <div>
                  <p className="text-white/70 text-xs">Active Yield $TIME</p>
                  <p className="text-white text-lg font-bold">
                    <NumberTicker value={stakingInfo.pendingRewards} decimals={4} />
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Award className="text-white/80 h-5 w-5" />
                <div>
                  <p className="text-white/70 text-xs">Total Earned</p>
                  <p className="text-white text-lg font-bold">
                    <NumberTicker value={tokenBalances.timeBalance + stakingInfo.pendingRewards} decimals={4} />
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Active Positions Section */}
          <div className="flex justify-between items-center mt-2 animate-[slideUp_0.7s_ease-out]">
            <div>
              <h2 className="text-typography-950 text-lg font-bold">Active Positions</h2>
              <p className="text-typography-600 text-xs mt-0.5">Your staked assets across properties</p>
            </div>
            <button
              onClick={() => navigate("/properties")}
              className="text-primary-600 text-sm font-medium hover:underline flex items-center gap-1 transition-all duration-300 hover:gap-2"
            >
              View all
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Staked Resorts Cards */}
          {stakedResorts.length === 0 ? (
            <div className="py-16 text-center bg-background-100 rounded-2xl border-2 border-dashed border-background-400 animate-[slideUp_0.8s_ease-out]">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center mx-auto mb-4">
                <Wallet className="w-8 h-8 text-primary-600" />
              </div>
              <p className="text-typography-900 text-lg font-semibold mb-1.5">No Active Positions</p>
              <p className="text-typography-600 text-sm mb-6 max-w-xs mx-auto">
                Start staking in resort properties to earn TIME rewards and build your portfolio
              </p>
              <button
                onClick={() => navigate("/properties")}
                className="bg-primary-500 text-white px-8 py-3 rounded-xl hover:bg-primary-600 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl inline-flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                <Plus className="h-5 w-5" />
                Explore Properties
              </button>
            </div>
          ) : (
            <div className="space-y-3 animate-[slideUp_0.8s_ease-out]">
              {stakedResorts.map((resort, index) => (
                <div
                  key={resort.id}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  className="animate-[slideUp_0.5s_ease-out]"
                >
                  <InvestmentGoalCard
                    resort={{ ...resort, userInvestment: resort.userStake }}
                    resortId={resort.id}
                    onClick={() => handleInvestmentPress(resort.id)}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Asset Breakdown */}
          <div className="mt-6 animate-[slideUp_0.9s_ease-out]">
            <h2 className="text-typography-950 text-lg font-bold mb-1">Asset Breakdown</h2>
            <p className="text-typography-600 text-xs mb-4">Your token balances and rewards</p>

            <div className="bg-background-100 rounded-2xl border border-background-400 overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="grid grid-cols-2 divide-x divide-background-400">
                <div className="p-5 hover:bg-background-50 transition-colors duration-200">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="bg-success-100 rounded-lg p-2">
                      <TrendingUp className="h-4 w-4 text-success-600" />
                    </div>
                    <p className="text-typography-700 text-xs font-medium">Total Staked</p>
                  </div>
                  <p className="text-typography-950 text-2xl font-bold">
                    <NumberTicker value={stakingInfo.totalStaked} decimals={0} />
                  </p>
                  <p className="text-success-600 text-xs font-semibold mt-1">RESORT</p>
                </div>

                <div className="p-5 hover:bg-background-50 transition-colors duration-200">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="bg-warning-100 rounded-lg p-2">
                      <Coins className="h-4 w-4 text-warning-600" />
                    </div>
                    <p className="text-typography-700 text-xs font-medium">Pending Yield</p>
                  </div>
                  <p className="text-typography-950 text-2xl font-bold">
                    <NumberTicker value={stakingInfo.pendingRewards} decimals={4} />
                  </p>
                  <p className="text-warning-600 text-xs font-semibold mt-1">TIME</p>
                </div>
              </div>

              <div className="border-t border-background-400 grid grid-cols-2 divide-x divide-background-400">
                <div className="p-5 hover:bg-background-50 transition-colors duration-200">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="bg-primary-100 rounded-lg p-2">
                      <Wallet className="h-4 w-4 text-primary-600" />
                    </div>
                    <p className="text-typography-700 text-xs font-medium">Available</p>
                  </div>
                  <p className="text-typography-950 text-2xl font-bold">
                    <NumberTicker value={tokenBalances.resortBalance} decimals={0} />
                  </p>
                  <p className="text-primary-600 text-xs font-semibold mt-1">RESORT</p>
                </div>

                <div className="p-5 hover:bg-background-50 transition-colors duration-200">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="bg-success-100 rounded-lg p-2">
                      <Award className="h-4 w-4 text-success-600" />
                    </div>
                    <p className="text-typography-700 text-xs font-medium">Lifetime Earned</p>
                  </div>
                  <p className="text-typography-950 text-2xl font-bold">
                    <NumberTicker value={tokenBalances.timeBalance} decimals={4} />
                  </p>
                  <p className="text-success-600 text-xs font-semibold mt-1">TIME</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Grow;

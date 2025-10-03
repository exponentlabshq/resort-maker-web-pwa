import { History, User as UserIcon, Copy, TrendingUp, RefreshCw } from "lucide-react";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { SimpleWalletSelector } from "../components/SimpleWalletSelector";
import { useUserInvestedResorts } from "../hooks/useUserInvestedResorts";
import { useStaking } from "../hooks/useStaking";
import { useState } from "react";

function Profile() {
  const { connected, account } = useWallet();
  const { investedResorts, loading: resortsLoading, refetch: refetchResorts } = useUserInvestedResorts();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { stakingInfo, tokenBalances, loading: stakingLoading, refetch: refetchStaking } = useStaking();
  const [copiedAddress, setCopiedAddress] = useState(false);

  function handleCopyAddress() {
    if (account?.address) {
      navigator.clipboard.writeText(account.address.toString());
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    }
  }

  function refetch() {
    refetchResorts();
    refetchStaking();
  }

  // If not connected, show wallet connection prompt
  if (!connected || !account) {
    return (
      <div className="flex-1 bg-background-0 overflow-y-auto flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-background-100 rounded-2xl p-8 text-center border border-background-300">
          <UserIcon className="w-16 h-16 text-primary-500 mx-auto mb-4" />
          <h2 className="text-typography-950 text-2xl font-semibold mb-2">Connect Your Wallet</h2>
          <p className="text-typography-600 mb-6">Connect your Aptos wallet to view your profile</p>
          <SimpleWalletSelector />
        </div>
      </div>
    );
  }

  const loading = resortsLoading || stakingLoading;
  const walletAddress = account.address.toString();
  const shortAddress = `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`;

  return (
    <div className="flex-1 bg-background-0 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="px-6 pt-16 pb-8 relative">
          <div className="flex justify-between items-center mb-8 animate-[fadeIn_0.5s_ease-out]">
            <h1 className="text-[rgb(187,218,80)] text-5xl tracking-wide font-clash font-bold">Profile</h1>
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

        <div className="px-6 pb-8 flex flex-col gap-6">
          {/* Wallet Info */}
          <div className="rounded-2xl p-6 flex flex-col gap-6 shadow-sm border border-background-200">
            {/* Profile Header */}
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                  <UserIcon className="text-white h-12 w-12" />
                </div>
              </div>

              <div className="flex flex-col items-center gap-2">
                <h2 className="text-typography-950 text-xl font-semibold">Profile</h2>
                <div className="flex items-center gap-2 bg-background-100 px-4 py-2 rounded-xl border border-background-300">
                  <code className="text-typography-700 text-sm font-mono">{shortAddress}</code>
                  <button onClick={handleCopyAddress} className="hover:bg-background-200 p-1 rounded transition-colors">
                    <Copy className={`h-4 w-4 ${copiedAddress ? "text-success-500" : "text-typography-500"}`} />
                  </button>
                </div>
                {copiedAddress && <p className="text-success-500 text-xs font-medium">Address copied!</p>}
              </div>
            </div>
          </div>

          {/* Active Positions */}
          <div className="rounded-2xl p-6 flex flex-col gap-4 shadow-sm border border-background-200">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <History className="text-primary-500" size={20} />
                <h3 className="text-typography-950 text-lg font-semibold">Active Positions</h3>
              </div>
              <span className="text-typography-600 text-sm font-medium">
                {investedResorts.length} {investedResorts.length === 1 ? "Position" : "Positions"}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {investedResorts.length === 0 ? (
                <div className="bg-background-50 rounded-xl p-8 text-center border border-background-300">
                  <TrendingUp className="h-12 w-12 text-typography-400 mx-auto mb-3" />
                  <p className="text-typography-600 font-medium mb-1">No Active Positions</p>
                  <p className="text-typography-500 text-sm">Start staking in properties to see your positions here</p>
                </div>
              ) : (
                <>
                  {investedResorts.map((resort, index) => (
                    <div
                      key={index}
                      className="bg-background-50 rounded-xl p-4 flex items-center justify-between border border-background-300"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div className="bg-primary-100 rounded-lg p-2">
                          <TrendingUp className="text-primary-600" size={16} />
                        </div>
                        <div className="flex-1">
                          <p className="text-typography-950 font-semibold">{resort.name}</p>
                          <p className="text-typography-600 text-sm">{resort.location}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-typography-950 font-semibold">
                          {resort.userInvestment.toLocaleString()} RESORT
                        </p>
                        <p className="text-typography-600 text-sm">
                          {((resort.userInvestment / resort.currentInvestment) * 100).toFixed(2)}% of pool
                        </p>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;

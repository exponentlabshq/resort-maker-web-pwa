import { useParams, useNavigate } from "react-router-dom";
import { MapPin, ArrowLeft, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getResortInfo, ResortInfo } from "../view-functions/getResortInfo";
import { getUserStakeInResort } from "../view-functions/getUserStakedResorts";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { SimpleWalletSelector } from "../components/SimpleWalletSelector";
import { stakeInResort } from "../entry-functions/stake_in_resort";
import { unstakeFromResort } from "../entry-functions/unstake";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import toast from "react-hot-toast";

function PropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { connected, account, signAndSubmitTransaction } = useWallet();
  const [resort, setResort] = useState<ResortInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [staking, setStaking] = useState(false);
  const [unstaking, setUnstaking] = useState(false);
  const [stakeAmount, setStakeAmount] = useState("");
  const [unstakeAmount, setUnstakeAmount] = useState("");
  const [userStake, setUserStake] = useState(0);

  const resortId = parseInt(id || "1");

  useEffect(() => {
    loadResort();
  }, [id, connected, account]);

  async function loadResort() {
    setLoading(true);
    try {
      const data = await getResortInfo(resortId);
      setResort(data);

      // Load user's stake in this resort if connected
      if (connected && account) {
        const stake = await getUserStakeInResort(account.address.toString(), resortId);
        setUserStake(stake);
      } else {
        setUserStake(0);
      }
    } catch (error) {
      console.error("Error loading resort:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleStake() {
    if (!connected || !stakeAmount || parseFloat(stakeAmount) <= 0) {
      alert("Please enter a valid stake amount");
      return;
    }

    const amount = parseFloat(stakeAmount);

    // Only check minimum investment if this is a new investor
    if (resort && userStake === 0 && amount < resort.minimumInvestment) {
      alert(`Minimum investment for new investors is ${resort.minimumInvestment} RESORT tokens`);
      return;
    }

    setStaking(true);
    try {
      await signAndSubmitTransaction(stakeInResort({ resortId, amount }));
      toast.success(`Successfully staked ${amount} RESORT tokens in ${resort?.name}!`);
      // Invalidate all related queries to refetch fresh data
      await queryClient.invalidateQueries({ queryKey: ["staking"] });
      await queryClient.invalidateQueries({ queryKey: ["userStakedResorts"] });
      await queryClient.invalidateQueries({ queryKey: ["userInvestedResorts"] });
      await queryClient.invalidateQueries({ queryKey: ["resorts"] });
      await loadResort();
      setStakeAmount("");
    } catch (error) {
      console.error("Error staking:", error);
      alert("Error staking: " + (error as Error).message);
    } finally {
      setStaking(false);
    }
  }

  async function handleUnstake() {
    if (!connected || !unstakeAmount || parseFloat(unstakeAmount) <= 0) {
      alert("Please enter a valid unstake amount");
      return;
    }

    const amount = parseFloat(unstakeAmount);

    if (amount > userStake) {
      alert(`You only have ${userStake} RESORT tokens staked in this resort`);
      return;
    }

    if (!confirm(`Are you sure you want to unstake ${amount} RESORT tokens from ${resort?.name}?`)) {
      return;
    }

    setUnstaking(true);
    try {
      await signAndSubmitTransaction(unstakeFromResort({ resortId, amount }));
      toast.success(`Successfully unstaked ${amount} RESORT tokens! Your tokens have been returned to your wallet.`);
      // Invalidate all related queries to refetch fresh data
      await queryClient.invalidateQueries({ queryKey: ["staking"] });
      await queryClient.invalidateQueries({ queryKey: ["userStakedResorts"] });
      await queryClient.invalidateQueries({ queryKey: ["userInvestedResorts"] });
      await queryClient.invalidateQueries({ queryKey: ["resorts"] });
      await loadResort();
      setUnstakeAmount("");
    } catch (error) {
      console.error("Error unstaking:", error);
      alert("Error unstaking: " + (error as Error).message);
    } finally {
      setUnstaking(false);
    }
  }

  if (loading) {
    return (
      <div className="flex-1 bg-background-0 overflow-y-auto pb-24">
        <div className="max-w-4xl mx-auto">
          {/* Header Skeleton */}
          <div className="px-6 pt-16 pb-8">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-3">
                <Skeleton className="w-10 h-10 rounded-full" />
                <Skeleton className="w-64 h-12" />
              </div>
              <Skeleton className="w-10 h-10 rounded-lg" />
            </div>
          </div>

          {/* Image Skeleton */}
          <div className="px-6 mb-6">
            <Skeleton className="w-full h-72 rounded-2xl" />
          </div>

          {/* Property Info Skeleton */}
          <div className="px-6 mb-6">
            <Skeleton className="w-3/4 h-12 mb-2" />
            <Skeleton className="w-48 h-5 mb-4" />

            {/* Status Badges */}
            <div className="mb-6 flex items-center gap-2">
              <Skeleton className="w-20 h-7 rounded-full" />
            </div>

            <Skeleton className="w-full h-20 mb-6" />

            {/* Pool Allocation Skeleton */}
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <Skeleton className="w-32 h-4" />
                <Skeleton className="w-12 h-4" />
              </div>
              <Skeleton className="w-full h-3 rounded-full" />
              <div className="flex justify-between mt-2">
                <Skeleton className="w-32 h-3" />
                <Skeleton className="w-32 h-3" />
              </div>
            </div>

            {/* Stats Grid Skeleton */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <Skeleton className="h-24 rounded-xl" />
              <Skeleton className="h-24 rounded-xl" />
              <Skeleton className="h-24 rounded-xl" />
              <Skeleton className="h-24 rounded-xl" />
            </div>

            {/* Staking Section Skeleton */}
            <Skeleton className="h-96 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!resort) {
    return (
      <div className="flex-1 bg-background-0 flex items-center justify-center">
        <div className="text-center">
          <p className="text-typography-600 mb-4">Property not found</p>
          <button onClick={() => navigate("/properties")} className="text-primary-500 hover:underline">
            Back to Properties
          </button>
        </div>
      </div>
    );
  }

  const fundedPercent = (resort.currentInvestment / resort.totalInvestmentNeeded) * 100;
  const remainingPool = resort.totalInvestmentNeeded - resort.currentInvestment;

  return (
    <div className="flex-1 bg-background-0 overflow-y-auto pb-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="px-6 pt-16 pb-8 relative">
          <div className="flex justify-between items-center mb-8 animate-[fadeIn_0.5s_ease-out]">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-background-100 rounded-full transition-colors"
              >
                <ArrowLeft className="text-typography-900" size={24} />
              </button>
              <h1 className="text-[rgb(187,218,80)] text-5xl tracking-wide font-clash font-bold">Property Details</h1>
            </div>
            <button
              onClick={loadResort}
              disabled={loading}
              className="p-2 rounded-lg bg-background-100 hover:bg-background-200 transition-all duration-300 border border-background-300 hover:scale-105 active:scale-95"
            >
              <RefreshCw
                className={`w-5 h-5 text-typography-900 transition-transform ${loading ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="px-6 mb-6">
          <img
            src={resort.imageUri || "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800"}
            alt={resort.name}
            className="w-full h-72 object-cover rounded-2xl"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800";
            }}
          />
        </div>

        {/* Property Info */}
        <div className="px-6 mb-6">
          <h2 className="text-[rgb(187,218,80)] text-5xl tracking-wide font-clash font-bold mb-2">{resort.name}</h2>
          <div className="flex items-center gap-1 mb-4">
            <MapPin className="text-typography-600" size={16} />
            <span className="text-typography-600">{resort.location}</span>
          </div>

          {/* Status Badge */}
          <div className="mb-6 flex items-center gap-2">
            <div
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                resort.isActive ? "bg-success-100 text-success-700" : "bg-error-100 text-error-700"
              }`}
            >
              {resort.isActive ? "Active" : "Inactive"}
            </div>
            {fundedPercent >= 100 && (
              <div className="px-3 py-1 rounded-full text-sm font-semibold bg-primary-100 text-primary-700">
                Pool Full
              </div>
            )}
          </div>

          <p className="text-typography-700 leading-relaxed mb-6">{resort.description}</p>

          {/* Pool Allocation */}
          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-typography-600 text-sm">Pool Allocation</span>
              <span className="text-primary-500 text-sm font-semibold">{fundedPercent.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-background-200 rounded-full h-3">
              <div
                className="bg-primary-500 h-3 rounded-full transition-all"
                style={{ width: `${Math.min(fundedPercent, 100)}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-typography-500">
              <span>{resort.currentInvestment.toLocaleString()} RESORT claimed</span>
              <span>{resort.totalInvestmentNeeded.toLocaleString()} RESORT pool</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-background-100 rounded-xl p-4">
              <p className="text-typography-600 text-sm mb-1">Total Pool Size</p>
              <p className="text-typography-950 text-2xl font-bold">
                {resort.totalInvestmentNeeded.toLocaleString()} RESORT
              </p>
            </div>
            <div className="bg-background-100 rounded-xl p-4">
              <p className="text-typography-600 text-sm mb-1">Already Claimed</p>
              <p className="text-primary-500 text-2xl font-bold">{resort.currentInvestment.toLocaleString()} RESORT</p>
            </div>
            <div className="bg-background-100 rounded-xl p-4">
              <p className="text-typography-600 text-sm mb-1">Minimum Stake</p>
              <p className="text-typography-950 text-2xl font-bold">{resort.minimumInvestment.toLocaleString()}</p>
            </div>
            <div className="bg-background-100 rounded-xl p-4">
              <p className="text-typography-600 text-sm mb-1">Pool Remaining</p>
              <p className="text-warning-600 text-2xl font-bold">{remainingPool.toLocaleString()}</p>
            </div>
          </div>

          {/* Staking/Unstaking Section */}
          {!connected ? (
            <div className="bg-background-100 rounded-2xl p-6 text-center">
              <h3 className="text-typography-950 text-lg font-semibold mb-4">Connect Wallet to Stake</h3>
              <SimpleWalletSelector />
            </div>
          ) : (
            <div className="space-y-4">
              {/* Show user's current stake if they have any */}
              {userStake > 0 && (
                <div className="bg-success-50 rounded-2xl p-4 border-2 border-success-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-typography-600 text-sm">Your Stake in this Property</p>
                      <p className="text-success-700 text-2xl font-bold">{userStake.toLocaleString()} RESORT</p>
                    </div>
                    <div className="text-success-600 text-xl">🎯</div>
                  </div>
                </div>
              )}

              {/* Stake Section */}
              <div className="bg-primary-50 rounded-2xl p-6">
                <h3 className="text-typography-950 text-lg font-semibold mb-4">
                  {userStake > 0 ? "Add More to Your Stake" : "Stake in this Property"}
                </h3>

                <div className="mb-4">
                  <label className="text-typography-700 text-sm mb-2 block">Amount to Stake (RESORT tokens)</label>
                  <Input
                    type="number"
                    min={userStake > 0 ? 0.01 : resort.minimumInvestment}
                    max={remainingPool}
                    step="0.01"
                    value={stakeAmount}
                    onChange={(e) => setStakeAmount(e.target.value)}
                    placeholder={userStake > 0 ? "Any amount" : `Min: ${resort.minimumInvestment}`}
                    className="w-full px-4 py-3 border border-background-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 bg-black"
                  />
                  <p className="text-xs text-typography-500 mt-1">
                    {userStake === 0 ? `Minimum: ${resort.minimumInvestment} RESORT • ` : ""}
                    Pool available: {remainingPool.toLocaleString()} RESORT
                  </p>
                </div>

                <div className="bg-black rounded-xl p-4 mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-typography-600">You Stake</span>
                    <span className="text-typography-950 font-semibold">{stakeAmount || "0"} RESORT</span>
                  </div>
                  {userStake === 0 && (
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-typography-600">Minimum Required</span>
                      <span className="text-typography-950 font-semibold">{resort.minimumInvestment} RESORT</span>
                    </div>
                  )}
                  <div className="border-t border-background-200 pt-2 mt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-typography-600 text-sm">Earn TIME tokens as rewards</span>
                      <span className="text-success-500 text-sm font-semibold">🎁 Staking Rewards</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleStake}
                  disabled={staking || !resort.isActive || fundedPercent >= 100}
                  className="w-full bg-primary-500 text-white rounded-xl h-14 font-semibold hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {staking
                    ? "Staking..."
                    : fundedPercent >= 100
                      ? "Fully Funded"
                      : !resort.isActive
                        ? "Property Inactive"
                        : "Stake RESORT Tokens"}
                </button>

                {fundedPercent < 100 && (
                  <p className="text-xs text-typography-500 mt-3 text-center">
                    💡 Stake RESORT tokens to help fund this property and earn TIME token rewards
                  </p>
                )}
              </div>

              {/* Unstake Section - only show if user has stake */}
              {userStake > 0 && (
                <div className="bg-gray-800 rounded-2xl p-6 border border-gray-600">
                  <h3 className="text-typography-950 text-lg font-semibold mb-4">Unstake from this Property</h3>

                  <div className="mb-4">
                    <label className="text-typography-700 text-sm mb-2 block">Amount to Unstake (RESORT tokens)</label>
                    <Input
                      type="number"
                      min={0.01}
                      max={userStake}
                      step="0.01"
                      value={unstakeAmount}
                      onChange={(e) => setUnstakeAmount(e.target.value)}
                      placeholder={`Max: ${userStake}`}
                      className="w-full px-4 py-3 border border-background-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 bg-black"
                    />
                    <p className="text-xs text-typography-500 mt-1">Your stake: {userStake.toLocaleString()} RESORT</p>
                  </div>

                  <button
                    onClick={handleUnstake}
                    disabled={unstaking}
                    className="w-full bg-red-600 text-white rounded-xl h-14 font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {unstaking ? "Unstaking..." : "Unstake RESORT Tokens"}
                  </button>

                  <p className="text-xs text-typography-500 mt-3 text-center">
                    ⚠️ Unstaking will remove your investment from this property and claim any pending rewards
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PropertyDetail;

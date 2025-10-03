import { useState } from "react";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { SimpleWalletSelector } from "./SimpleWalletSelector";
import { TokenSection } from "./TokenSection";
import { ResortSection } from "./ResortSection";
import { StakingSection } from "./StakingSection";

export function ContractTester() {
  const { connected, account } = useWallet();
  const [activeTab, setActiveTab] = useState<"tokens" | "resorts" | "staking">("tokens");

  if (!connected || !account) {
    return (
      <div className="max-w-md mx-auto">
        <div className="bg-black text-white rounded-lg shadow p-6 text-center">
          <h2 className="text-xl font-semibold mb-4">Connect Your Wallet</h2>
          <p className="text-gray-300 mb-6">Connect your Aptos wallet to test the Resort Maker contracts</p>
          <SimpleWalletSelector />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Wallet Info */}
      <div className="bg-black text-white rounded-lg shadow p-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Connected Wallet</h3>
            <p className="text-sm text-gray-300 font-mono">
              {account.address.toString().slice(0, 10)}...{account.address.toString().slice(-8)}
            </p>
          </div>
          <SimpleWalletSelector />
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6">
        {[
          { id: "tokens", label: "Tokens" },
          { id: "resorts", label: "Resorts" },
          { id: "staking", label: "Staking" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === tab.id ? "bg-blue-500 text-white" : "bg-black text-white hover:bg-gray-800"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === "tokens" && <TokenSection />}
        {activeTab === "resorts" && <ResortSection />}
        {activeTab === "staking" && <StakingSection />}
      </div>
    </div>
  );
}

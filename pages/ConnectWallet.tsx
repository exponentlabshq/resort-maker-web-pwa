import { useNavigate } from "react-router-dom";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { SimpleWalletSelector } from "../components/SimpleWalletSelector";
import { Wallet as WalletIcon, Shield, Coins, TrendingUp } from "lucide-react";
import { useEffect } from "react";

function ConnectWallet() {
  const navigate = useNavigate();
  const { connected } = useWallet();

  useEffect(() => {
    if (connected) {
      navigate("/properties");
    }
  }, [connected, navigate]);

  return (
    <div className="flex-1 bg-background-0 overflow-y-auto flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <WalletIcon className="w-10 h-10 text-primary-500" />
          </div>
          <h1 className="text-typography-950 text-3xl font-semibold mb-3">Connect Your Wallet</h1>
          <p className="text-typography-600 text-lg max-w-md mx-auto">
            Connect your Aptos wallet to start investing in luxury resort properties
          </p>
        </div>

        {/* Features Grid */}
        <div className="w-full max-w-md mb-8 grid grid-cols-1 gap-4">
          <div className="bg-background-100 border border-background-300 rounded-2xl p-5 flex items-start gap-4">
            <div className="w-12 h-12 bg-success-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Shield className="w-6 h-6 text-success-600" />
            </div>
            <div>
              <h3 className="text-typography-950 font-semibold mb-1">Secure & Safe</h3>
              <p className="text-typography-600 text-sm">Your keys, your crypto. We never have access to your funds.</p>
            </div>
          </div>

          <div className="bg-background-100 border border-background-300 rounded-2xl p-5 flex items-start gap-4">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Coins className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h3 className="text-typography-950 font-semibold mb-1">Low Investment Minimum</h3>
              <p className="text-typography-600 text-sm">Start investing in real estate with as little as $100.</p>
            </div>
          </div>

          <div className="bg-background-100 border border-background-300 rounded-2xl p-5 flex items-start gap-4">
            <div className="w-12 h-12 bg-warning-100 rounded-full flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-6 h-6 text-warning-600" />
            </div>
            <div>
              <h3 className="text-typography-950 font-semibold mb-1">Passive Income</h3>
              <p className="text-typography-600 text-sm">
                Earn rental income automatically distributed to your wallet.
              </p>
            </div>
          </div>
        </div>

        {/* Connect Button */}
        <div className="w-full max-w-md">
          <SimpleWalletSelector />
        </div>
      </div>
    </div>
  );
}

export default ConnectWallet;

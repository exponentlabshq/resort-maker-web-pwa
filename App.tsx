import { WalletProvider } from "./components/WalletProvider";
import { ContractTester } from "./components/ContractTester";
import "./index.css";

function App() {
  return (
    <WalletProvider>
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Resort Maker - Contract Tester</h1>
            <p className="text-gray-600">Simple interface for testing Resort Maker smart contracts</p>
          </header>

          <ContractTester />
        </div>
      </div>
    </WalletProvider>
  );
}

export default App;

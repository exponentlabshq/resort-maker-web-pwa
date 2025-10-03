import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import TabNavigation from "./components/TabNavigation";
import Properties from "./pages/Properties";
import Wallet from "./pages/Wallet";
import Grow from "./pages/Grow";
import Profile from "./pages/Profile";
import PropertyDetail from "./pages/PropertyDetail";
import Onboarding from "./pages/Onboarding";
import ConnectWallet from "./pages/ConnectWallet";
import { ContractTester } from "./components/ContractTester";
import "./index.css";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);
  return (
    <Router>
      <div className="min-h-screen bg-background-0 flex flex-col max-w-lg mx-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/onboarding" replace />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/connect-wallet" element={<ConnectWallet />} />
          <Route
            path="/*"
            element={
              <div className="flex-1 overflow-hidden flex flex-col">
                <main className="flex-1 overflow-hidden">
                  <Routes>
                    <Route path="/properties" element={<Properties />} />
                    <Route path="/property/:id" element={<PropertyDetail />} />
                    <Route path="/wallet" element={<Wallet />} />
                    <Route path="/grow" element={<Grow />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/contract-tester" element={<ContractTester />} />
                  </Routes>
                </main>
                <TabNavigation />
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

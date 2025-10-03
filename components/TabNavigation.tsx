import { Home, TrendingUp, User, Wallet, Settings } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { MODULE_ADDRESS } from "../constants";
import { useMemo } from "react";

interface TabItem {
  label: string;
  path: string;
  icon: React.ElementType;
}

const baseTabItems: TabItem[] = [
  {
    label: "Properties",
    path: "/properties",
    icon: Home,
  },
  {
    label: "Grow",
    path: "/grow",
    icon: TrendingUp,
  },
  {
    label: "Wallet",
    path: "/wallet",
    icon: Wallet,
  },
  {
    label: "Profile",
    path: "/profile",
    icon: User,
  },
];

const adminTabItem: TabItem = {
  label: "Admin",
  path: "/contract-tester",
  icon: Settings,
};

function TabNavigation() {
  const location = useLocation();
  const { account } = useWallet();

  const isAdmin = useMemo(() => {
    if (!account?.address) return false;
    return account.address.toString().toLowerCase() === MODULE_ADDRESS.toLowerCase();
  }, [account?.address]);

  const tabItems = useMemo(() => {
    return isAdmin ? [...baseTabItems, adminTabItem] : baseTabItems;
  }, [isAdmin]);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background-0/60 backdrop-blur-xl border-t border-background-300/50 z-50 shadow-[0_-2px_20px_rgba(0,0,0,0.1)]">
      <div className="max-w-lg mx-auto flex">
        {tabItems.map((route, index) => {
          const Icon = route.icon;
          const isActive = location.pathname === route.path;
          return (
            <Link
              key={index}
              to={route.path}
              className="flex-1 flex flex-col items-center justify-center py-4 gap-1.5 hover:bg-background-50/50 transition-all duration-300 relative group"
            >
              {isActive && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary-500 rounded-full animate-[slideDown_0.3s_ease-out]" />
              )}
              <Icon
                className={`w-6 h-6 transition-all duration-300 ${
                  isActive
                    ? "text-primary-600 scale-110"
                    : "text-primary-400 opacity-55 group-hover:opacity-90 group-hover:scale-105"
                }`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span
                className={`text-xs leading-4 tracking-wider transition-all duration-300 ${
                  isActive ? "text-primary-600 font-semibold" : "text-primary-500 opacity-55 group-hover:opacity-90"
                }`}
              >
                {route.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default TabNavigation;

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
    <div className="fixed bottom-0 left-0 right-0 bg-background-0 border-t border-background-300 z-50">
      <div className="max-w-lg mx-auto flex">
        {tabItems.map((route, index) => {
          const Icon = route.icon;
          const isActive = location.pathname === route.path;
          return (
            <Link
              key={index}
              to={route.path}
              className="flex-1 flex flex-col items-center justify-center py-4 gap-1.5 hover:bg-background-50 transition-colors"
            >
              <Icon
                className={`w-6 h-6 text-background-900 ${isActive ? "" : "opacity-55"}`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={`text-xs leading-4 text-typography-900 tracking-wider ${isActive ? "" : "opacity-55"}`}>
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

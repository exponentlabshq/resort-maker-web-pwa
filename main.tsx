import "./index.css";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster as HotToaster } from "react-hot-toast";

import App from "@/App.tsx";
// Internal components
import { Toaster } from "@/components/ui/toaster.tsx";
import { TooltipProvider } from "@/components/ui/tooltip.tsx";
import { WalletProvider } from "@/components/WalletProvider.tsx";
import { WrongNetworkAlert } from "@/components/WrongNetworkAlert";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // Data stays fresh for 5 minutes
      gcTime: 10 * 60 * 1000, // Cache persists for 10 minutes
      refetchOnWindowFocus: false, // Don't refetch on tab switch
      refetchOnMount: false, // Don't refetch on component mount if data exists
      retry: 1, // Only retry failed requests once
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <WalletProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider delayDuration={100}>
          <App />
          <WrongNetworkAlert />
          <Toaster />
          <HotToaster
            position="top-center"
            toastOptions={{
              duration: 3000,
              style: {
                background: "rgb(6, 10, 14)",
                color: "rgb(245, 245, 245)",
                border: "1px solid rgb(12, 19, 29)",
              },
              success: {
                iconTheme: {
                  primary: "rgb(34, 197, 94)",
                  secondary: "white",
                },
              },
              error: {
                iconTheme: {
                  primary: "rgb(239, 68, 68)",
                  secondary: "white",
                },
              },
            }}
          />
        </TooltipProvider>
      </QueryClientProvider>
    </WalletProvider>
  </React.StrictMode>,
);

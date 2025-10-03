export const NETWORK = import.meta.env.VITE_APP_NETWORK ?? "testnet";
export const MODULE_ADDRESS =
  import.meta.env.VITE_MODULE_ADDRESS ?? "0x19525d9c69208c98fe37bb48871c0f23ef75d1794335c0d4a28a7603e18ab470";
export const CREATOR_ADDRESS = import.meta.env.VITE_FA_CREATOR_ADDRESS;
export const RESORT_TOKEN_ADDRESS =
  import.meta.env.VITE_RESORT_TOKEN_ADDRESS ?? "0x77380c8908c1f569bd361bba0327448533657f49740f784491f0f3f185b7e6e2";
export const TIME_TOKEN_ADDRESS =
  import.meta.env.VITE_TIME_TOKEN_ADDRESS ?? "0xe4ca01a0f1e5dbed70d17e85a99b68ee35c22eb8b391a0b61f37803b9c044a2f";
export const IS_DEV = Boolean(import.meta.env.DEV);
export const IS_PROD = Boolean(import.meta.env.PROD);
export const APTOS_API_KEY = import.meta.env.VITE_APTOS_API_KEY;

// Token configurations
export const RESORT_TOKEN_CONFIG = {
  name: "Resort Token",
  symbol: "RESORT",
  decimals: 6,
  initialPrice: 1, // $1 per RESORT token
  maxSupply: 10_000_000, // 10 million tokens
};

export const TIME_TOKEN_CONFIG = {
  name: "Time Token",
  symbol: "TIME",
  decimals: 6,
  // Earned as rewards for staking RESORT tokens
};

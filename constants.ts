export const NETWORK = import.meta.env.VITE_APP_NETWORK ?? "testnet";
export const MODULE_ADDRESS =
  import.meta.env.VITE_MODULE_ADDRESS ?? "0x6c8ecc10405f34487dafa764599067f8873860234e271564af3864f6ae611f22";
export const CREATOR_ADDRESS = import.meta.env.VITE_FA_CREATOR_ADDRESS;
export const RESORT_TOKEN_ADDRESS =
  import.meta.env.VITE_RESORT_TOKEN_ADDRESS ?? "0xefc04113ce5f070ed80575d2c96741698f7c4a7233636d4abc8cc8f38baa7722";
export const TIME_TOKEN_ADDRESS =
  import.meta.env.VITE_TIME_TOKEN_ADDRESS ?? "0xb563752c50e780430077905611cdb220390c99b2caba295fcd31cf08f7f5855";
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

interface TokenInformation {
  chainId: string;
  dexId: string;
  url: string;
  pairAddress: string;
  labels: string[];
  baseToken: {
    address: string;
    name: string;
    symbol: string;
  };
  quoteToken: {
    address: string;
    name: string;
    symbol: string;
  };
  priceNative: string;
  priceUsd: string;
  txns: {
    [key: string]: {
      buys: number;
      sells: number;
    };
  };
  volume: {
    [key: string]: number;
  };
  priceChange: {
    [key: string]: number;
  };
  liquidity: {
    usd: number;
    base: number;
    quote: number;
  };
  fdv: number;
  marketCap: number;
  pairCreatedAt: number;
  info: {
    imageUrl: string;
    websites: {
      url: string;
    }[];
    socials: {
      platform: string;
      handle: string;
    }[];
  };
  boosts: {
    active: number;
  };
}

export async function getTokenData({ token = "" }) {
  try {
    const response = await fetch(
      `https://api.dexscreener.com/tokens/v1/solana/${token}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch token data");
    }

    const data = (await response.json()) as TokenInformation[];
    if (!data || !Array.isArray(data) || !data.length) {
      throw new Error("Unexpected token data format or empty response");
    }

    return data[0];
  } catch (error) {
    let errorMessage = "Failed to fetch token data.";
    if (error instanceof Error) {
      errorMessage += ` Error: ${error.message}`;
    }
    return errorMessage;
  }
}

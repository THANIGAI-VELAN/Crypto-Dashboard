import axios from "axios";

const BASE_URL = "https://api.coingecko.com/api/v3";

export const fetchMarketData = async () => {
  const { data } = await axios.get(`${BASE_URL}/coins/markets`, {
    params: {
      vs_currency: "usd",
      order: "market_cap_desc",
      per_page: 20,
      page: 1,
      sparkline: false,
      price_change_percentage: "24h",
    },
  });

  return data.map((coin) => ({
    id: coin.id,
    name: coin.name,
    symbol: coin.symbol.toUpperCase(),
    price: coin.current_price,
    change24h: coin.price_change_percentage_24h,
    marketCap: coin.market_cap,
    image: coin.image,
  }));
};

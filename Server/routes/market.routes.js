import express from "express";
import { fetchMarketData } from "../services/coingecko.service.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const marketData = await fetchMarketData();
    res.json({ data: marketData });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch market data",
    });
  }
});

export default router;

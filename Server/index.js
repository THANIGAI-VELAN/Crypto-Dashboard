import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import marketRoutes from "./routes/market.routes.js";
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

dotenv.config();

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "Crypto API running 🚀" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.use("/api/market", marketRoutes);
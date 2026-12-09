import express from "express";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", process.env.CLIENT_ORIGIN || "http://localhost:5173");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

const drops = [
  {
    id: "drop-001",
    title: "Genesis Creator Drop",
    creator: "Nova Studio",
    category: "Digital Art",
    priceEth: 0.25,
    bids: 12
  },
  {
    id: "drop-002",
    title: "Neon Motion Series",
    creator: "Pixel Collective",
    category: "Animation",
    priceEth: 0.4,
    bids: 8
  }
];

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "CreatorBid API" });
});

app.get("/api/drops", (_req, res) => {
  res.json({ count: drops.length, data: drops });
});

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.listen(PORT, () => {
  console.log(`CreatorBid API running at http://localhost:${PORT}`);
});

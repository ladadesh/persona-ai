// One process, one port: Express API + Vite (dev, HMR) or built dist (prod).
import express from "express";
import chat from "./routes/chat.js";

try { process.loadEnvFile(); } catch {} // .env optional
const prod = process.env.NODE_ENV === "production";
const app = express();
app.use(express.json());
app.use("/api/chat", chat); // add new routers under /api here

if (prod) {
  app.use(express.static("dist"));
} else {
  const { createServer } = await import("vite");
  app.use((await createServer({ server: { middlewareMode: true } })).middlewares);
}

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`http://localhost:${port}`));

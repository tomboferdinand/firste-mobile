import express from "express";
import cors from "cors";
import venteRoutes from "./routes/venteRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", venteRoutes)
app.use(errorHandler)

export default app
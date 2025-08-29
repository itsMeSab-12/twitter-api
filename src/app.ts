import express from 'express';
import healthRoutes from "./routes/healthRoutes";
import authRoutes from "./routes/authRoutes";
const app = express();
/* ------------------------------- middlewares ------------------------------ */
app.use(express.json());
/* ------------------------------- app routes ------------------------------- */
/* ------------------------ health status check route ----------------------- */
app.use("/health", healthRoutes);
app.use("/auth", authRoutes);
export default app;

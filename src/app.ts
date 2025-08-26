import express from 'express';
import healthRoutes from "./routes/healthRoutes";
const app = express();
/* ------------------------------- middlewares ------------------------------ */
app.use(express.json());
/* ------------------------------- app routes ------------------------------- */
/* ------------------------ health status check route ----------------------- */
app.use("/health", healthRoutes);

export default app;

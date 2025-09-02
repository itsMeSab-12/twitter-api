import express from 'express';
import healthRoutes from "./routes/healthRoutes";
import authRoutes from "./routes/authRoutes";
import profileRoutes from "./routes/profileRoutes";
import tweetRoutes from "./routes/tweetRoutes";
const app = express();
/* ------------------------------- middlewares ------------------------------ */
app.use(express.json());
/* ------------------------------- app routes ------------------------------- */
/* ------------------------ health status check route ----------------------- */
app.use("/health", healthRoutes);
app.use("/auth", authRoutes);
app.use("/profile", profileRoutes);
app.use("/tweet", tweetRoutes);

export default app;

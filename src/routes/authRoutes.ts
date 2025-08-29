import { Router } from "express";
import { loginController, logoutController, registerController } from "../controllers/authControllers";

const router = Router();
router.post("/login", loginController);
router.get("/logout", logoutController);
router.post("/register", registerController);
1
export default router;

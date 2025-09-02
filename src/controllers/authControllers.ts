import { Request, Response } from "express";
import { RegisterSchema, LoginSchema } from "../types/schemas";
import { authService } from "../services/authService";
import { errorHandler } from "../lib/utils";

export const loginController = async (req: Request, res: Response) => {
    try {
        const input = req.body;
        const validated = LoginSchema.parse(input);
        const token = await authService.login(validated);
        return res.status(200).json({
            message: "User logged in successfully",
            jwt: token
        })

    } catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }

}

export const logoutController = (req: Request, res: Response) => {
    return res.json({ status: "ok", message: "logout endpoint reached" })
}

export const registerController = async (req: Request, res: Response) => {
    try {
        const validated = RegisterSchema.parse(req.body);
        await authService.register(validated);
        return res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        const { status, message, payload } = errorHandler(err);
        return res.status(status).json({ message, payload });
    }
};

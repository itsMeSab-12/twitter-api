import { Request, Response } from "express";
import { RegisterSchema, LoginSchema } from "../types/schemas";
export const loginController = (req: Request, res: Response) => {
    const { email, password } = req.body;
    return res.json({ status: "ok", message: "login endpoint reached" })
}

export const logoutController = (req: Request, res: Response) => {
    return res.json({ status: "ok", message: "logout endpoint reached" })
}

export const registerController = async (req: Request, res: Response) => {
    try {
        const input = req.body;
        const validated = RegisterSchema.parse(input);
        return res.json({ status: "ok", data: validated })
    } catch (err) {
        return res.json({ status: "not ok", message: err })
    }

}
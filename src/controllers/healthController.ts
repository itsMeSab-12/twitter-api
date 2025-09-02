import { Request, Response } from "express";

export const healthController = (req: Request, res: Response) => {
    res.json({ message: "endpoint reached, status ok" });
}
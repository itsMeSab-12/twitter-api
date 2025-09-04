import { Request, Response, NextFunction } from "express";
import { UnauthorizedAccessError } from "./customErrors";
import { verifyToken } from "./utils";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new UnauthorizedAccessError("Missing Bearer Token");
        }

        const token = authHeader.split(" ")[1];
        if (!token) {
            throw new UnauthorizedAccessError("Missing Bearer Token");
        }
        const payload = verifyToken(token);
        (req as any).user = payload;

        next();
        return res;
    } catch (err) {
        if (err instanceof UnauthorizedAccessError)
            return res.status(401).json({ message: `Unauthorized Access : ${err.message}` });
        return res.status(401).json({ message: `Unauthorized Access` });
    }
}

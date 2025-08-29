
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";

export const errorLogger = (e: Error | string | null) => { console.error(e) };

export const getPasswordHash = async (plaintext: string, saltRounds = 5) => {
    return bcrypt.hash(plaintext, saltRounds);
}
export const verifyPassword = async (plaintext: string, hashedPassword: string) => {
    return bcrypt.compare(plaintext, hashedPassword);
}

export const generateToken = (payload: { iss: number }, expire = 60 * 60) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not set in environment");
    }
    return jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: expire })
}

export const verifyToken = (token: string) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not set in environment");
    }
    return jwt.verify(token, process.env.JWT_SECRET!);
}
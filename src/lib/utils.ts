
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
import { ZodError } from "zod";
import {
    DatabaseError,
    DuplicateError,
    InvalidCredentialsError,
    InvalidInputParameters,
    LockedAccountAccessError,
    NotFoundError,
    TweetContentInvalidError,
    UnauthorizedAccessError
} from "../lib/customErrors";
import { HTTPStatusCode } from "../types/common";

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

export const errorHandler = (err: unknown): {
    status: HTTPStatusCode;
    message: string;
    payload: any;
} => {
    if (err instanceof ZodError) {
        return {
            status: 400,
            message: "Validation Failed",
            payload: err.issues.map(issue => ({
                path: issue.path.join("."),
                message: issue.message
            }))
        };
    } else if (err instanceof InvalidCredentialsError) {
        return { status: 401, message: "Invalid email or password", payload: null };
    } else if (err instanceof DuplicateError) {
        return { status: 409, message: err.message || "User with the given Email Already Exists", payload: null };
    } else if (err instanceof DatabaseError) {
        return { status: 500, message: "Internal Server Error", payload: null };
    } else if (err instanceof LockedAccountAccessError) {
        return { status: 403, message: "The Account has been locked due to repeated incorrect login attempts. Please try again in some time", payload: null };
    } else if (err instanceof InvalidInputParameters) {
        return { status: 400, message: `The Input parameter is not valid : ${err.message}`, payload: null };
    } else if (err instanceof NotFoundError) {
        return { status: 404, message: err.message || "The requested resource is not found", payload: null };
    } else if (err instanceof TweetContentInvalidError) {
        return { status: 400, message: `Tweet content invalid : ${err.message}`, payload: null };
    } else if (err instanceof UnauthorizedAccessError) {
        return { status: 401, message: `Unauthorized Access: ${err.message}`, payload: null };
    }
    else {
        return {
            status: 500, message: "Unexpected Error", payload: null
        };
    }
};

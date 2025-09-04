import { Gender } from "./common";

export interface User {
    id: number;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    gender?: Gender;
    address?: string;
    phoneNumber?: string;
    createdAt: string;
}

export interface AuthUser {
    id: number;
    email: string;
    hashedPassword: string;
    isAdmin?: boolean;
    failedLoginCount?: number;
    accLock?: boolean;
    lastLockTime?: string;
}

export interface Tweet {
    id: number;
    userID: number;
    content: string;
    retweetOf?: number | null;
    createdAt: string;
}

export interface Like {
    tweetID: number;
    userID: number;
    createdAt: string;
}

export interface Comment {
    id: number;
    userID: number;
    content: string;
    tweetID: number;
    replyTo?: number;
    createdAt: string;
}

export interface Follow {
    followeeID: number;
    followerID: number;
    createdAt: string;
}
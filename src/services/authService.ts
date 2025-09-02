import { z } from "zod";
import { LoginSchema, RegisterSchema } from "../types/schemas";
import { CreateUserDTO, UserDAO } from "../dao/UserDAO";
import { CreateAuthDTO, AuthDAO } from "../dao/AuthDAO";
import { DuplicateError, InvalidCredentialsError, LockedAccountAccessError } from "../lib/customErrors";
import { generateToken, getPasswordHash, verifyPassword } from "../lib/utils";
import db from "../db/init";

export const authService = {
    async register({
        firstName,
        lastName,
        dateOfBirth,
        email,
        password,
        isAdmin,
        failedLoginCount
    }: z.infer<typeof RegisterSchema>): Promise<Boolean> {
        //ingest validated input and create DTOs (User & Auth)
        const userInput: CreateUserDTO = {
            firstName,
            lastName,
            dateOfBirth
        };
        //check user already exists: email 
        const exists = AuthDAO.findByEmail(email);
        if (exists) {
            throw new DuplicateError("User with the given Email Already Exists");
        }

        try {
            db.prepare("BEGIN").run();
            const userID = UserDAO.create(userInput);
            //store password hash 
            const hashedPassword = await getPasswordHash(password);
            const authInput: CreateAuthDTO = {
                id: userID,
                email,
                hashedPassword,
                isAdmin,
                failedLoginCount
            };
            AuthDAO.create(authInput);
            db.prepare("COMMIT").run();
        }
        catch (err) {
            db.prepare("ROLLBACK").run();
            console.log(err);
            throw err;
        }

        return true;
    },
    async login({
        email,
        password
    }: z.infer<typeof LoginSchema>): Promise<string> {
        try {
            const authUser = AuthDAO.findByEmail(email);
            if (authUser) {
                if (authUser.accLock) {
                    const lockedAt = new Date(authUser.lastLockTime ?? "").getTime();
                    const now = new Date().getTime();
                    console.error("Account Locked");
                    console.log({ diff: now - lockedAt });
                    if (now - lockedAt < 5 * 60 * 1000) // c5mins
                        throw new LockedAccountAccessError("Account is locked due to repeated incorrect login attempts");
                }
                const ok = await verifyPassword(password, authUser.hashedPassword);
                const currentFailedCount = (authUser.failedLoginCount ?? 0);
                //if success then create jwt token 
                if (!ok) {
                    if (currentFailedCount >= 5) {
                        AuthDAO.update(authUser.id, { failedLoginCount: currentFailedCount + 1, accLock: true, lastLockTime: new Date().toUTCString() });
                    }
                    AuthDAO.update(authUser.id, { failedLoginCount: currentFailedCount + 1 });
                    throw new InvalidCredentialsError("The given email or password is incorrect");
                }
                if (currentFailedCount > 0 || authUser.accLock)
                    AuthDAO.update(authUser.id, { failedLoginCount: 0, accLock: false });
                const token = generateToken({ iss: authUser.id });
                return token;
            }
            else {
                throw new InvalidCredentialsError("The given email or password is incorrect");
            }
        }
        catch (err) {
            throw err;
        }
    }
}

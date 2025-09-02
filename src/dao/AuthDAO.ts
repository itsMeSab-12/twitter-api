import { AuthUser } from "../types/entities";
import db from "../db/init";
import { DatabaseError, DuplicateError, NotFoundError } from "../lib/customErrors";

export interface CreateAuthDTO {
    id: number; // obtained from UserDAO
    email: string;
    hashedPassword: string;
    isAdmin?: boolean;
    failedLoginCount?: number;
    accLock?: boolean;
    lastLockTime?: string;
}

export interface AuthRecord {
    user_id: number;
    email: string;
    hashed_password: string;
    is_admin: boolean;
    failed_login_count: number;
    acc_lock: boolean;
    last_lock_time: string;
}



export class AuthDAO {
    static find(id: number): AuthUser {
        const stmt = db.prepare("SELECT * FROM auth WHERE user_id = (?)");
        const row = stmt.get(id) as AuthRecord | null;
        if (!row) throw new NotFoundError("No auth with the given id");
        return AuthDAO.processAuthRowData(row);
    }
    static findByEmail(email: string): AuthUser | null {
        const stmt = db.prepare("SELECT * FROM auth WHERE email = (?)");
        const row = stmt.get(email) as AuthRecord | null;
        if (!row) return null;
        return AuthDAO.processAuthRowData(row);
    }
    static create(data: CreateAuthDTO): number {
        const stmt = db.prepare("SELECT COUNT(*) as count FROM auth WHERE email = (?)");
        const { count } = stmt.get(data.email) as { count: number };
        if (count !== 0)
            throw new DuplicateError("AuthUser with given email id already exists");
        const { id, email, hashedPassword } = data;
        const isAdmin = data.isAdmin ?? false;
        const failedLoginCount = data.failedLoginCount ?? 0;
        const accLock = data.accLock ?? false;
        const lastLockTime = data.lastLockTime ?? null;
        console.log({
            ...data,
            isAdmin,
            failedLoginCount,
            accLock,
            lastLockTime
        })
        const stmt2 = db.prepare("INSERT INTO auth (user_id, email, hashed_password, is_admin, failed_login_count, acc_lock, last_lock_time) VALUES (?,?,?,?,?,?,?)");
        const info = stmt2.run(id, email, hashedPassword, isAdmin ? 1 : 0, failedLoginCount, accLock ? 1 : 0, lastLockTime);
        const ok = info.changes === 1;
        if (!ok) throw new DatabaseError("There was an error during user creation.");
        return info.lastInsertRowid as number;
    }
    static update(id: number, data: Partial<CreateAuthDTO>): boolean {

        const existing = db.prepare("SELECT * FROM auth WHERE user_id = ?").get(id) as AuthRecord | undefined;
        if (!existing) throw new NotFoundError("Auth record not found");

        const fields: string[] = [];
        const values: any[] = [];

        if (data.email !== undefined) {
            fields.push("email = ?");
            values.push(data.email);
        }
        if (data.hashedPassword !== undefined) {
            fields.push("hashed_password = ?");
            values.push(data.hashedPassword);
        }
        if (data.isAdmin !== undefined) {
            fields.push("is_admin = ?");
            values.push(data.isAdmin ? 1 : 0);
        }
        if (data.failedLoginCount !== undefined) {
            fields.push("failed_login_count = ?");
            values.push(data.failedLoginCount);
        }
        if (data.accLock !== undefined) {
            fields.push("acc_lock = ?");
            values.push(data.accLock ? 1 : 0);
        }
        if (data.lastLockTime !== undefined) {
            fields.push("last_lock_time = ?");
            values.push(data.lastLockTime);
        }

        if (fields.length === 0) return true; // nothing to do, consider it success

        const query = `UPDATE auth SET ${fields.join(", ")} WHERE user_id = ?`;
        values.push(id);
        const info = db.prepare(query).run(...values);

        if (info.changes !== 1) throw new DatabaseError("Failed to update auth record");

        return true;
    }
    static delete(id: number): boolean {
        const stmt = db.prepare("DELETE FROM auth WHERE user_id = ?");
        const info = stmt.run(id);
        if (info.changes === 0) throw new NotFoundError("Auth record  not found");
        return true;
    }
    static processAuthRowData(row: AuthRecord): AuthUser {
        return {
            id: row.user_id,
            email: row.email,
            hashedPassword: row.hashed_password,
            isAdmin: row.is_admin,
            failedLoginCount: row.failed_login_count,
            accLock: row.acc_lock,
            lastLockTime: row.last_lock_time
        }
    }
}
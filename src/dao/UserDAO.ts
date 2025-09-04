import { Gender } from "../types/common";
import { User } from "../types/entities";
import db from "../db/init";
import { NotFoundError, DuplicateError, DatabaseError } from "../lib/customErrors";

export interface CreateUserDTO {
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    gender?: Gender;
    address?: string;
    phoneNumber?: string;
}

export interface UserRecord {
    user_id: number;
    first_name: string;
    last_name: string;
    date_of_birth: string;
    gender: Gender;
    home_address: string;
    phone_number: string;
    created_at: string;
}



export class UserDAO {
    static find(id: number): User {
        const stmt = db.prepare("SELECT * FROM users WHERE user_id = (?)");
        const row = stmt.get(id) as UserRecord | null;
        if (!row) throw new NotFoundError("No User with the given id");
        return UserDAO.processUserRowData(row);
    }

    static fetchAll(): User[] {
        const stmt = db.prepare("SELECT * FROM users");
        const rows = stmt.all() as UserRecord[];
        if (!rows || rows.length === 0) return [];
        const data = [];
        for (const row of rows) {
            data.push(UserDAO.processUserRowData(row));
        }
        return data;
    }

    static create(data: CreateUserDTO): number {
        //FIXME : Duplicate Insertion
        const { firstName, lastName, dateOfBirth } = data;
        const gender = data.gender || null;
        const address = data.address || null;
        const phoneNumber = data.phoneNumber || null;
        const stmt = db.prepare("INSERT INTO users (first_name,last_name,date_of_birth,gender,home_address,phone_number) VALUES(?,?,?,?,?,?)");
        const info = stmt.run(firstName, lastName, dateOfBirth, gender, address, phoneNumber);
        const ok = info.changes === 1;
        if (!ok) throw new DatabaseError("There was an error during user creation.");
        return info.lastInsertRowid as number;
    }

    static update(id: number, data: Partial<CreateUserDTO>): boolean {

        const user = UserDAO.find(id);
        if (!user) throw new NotFoundError("No User with the given id");

        const fields: string[] = [];
        const values: any[] = [];

        if (data.firstName !== undefined) {
            fields.push("first_name = ?");
            values.push(data.firstName);
        }
        if (data.lastName !== undefined) {
            fields.push("last_name = ?");
            values.push(data.lastName);
        }
        if (data.dateOfBirth !== undefined) {
            fields.push("date_of_birth = ?");
            values.push(data.dateOfBirth);
        }
        if (data.gender !== undefined) {
            fields.push("gender = ?");
            values.push(data.gender);
        }
        if (data.address !== undefined) {
            fields.push("home_address = ?");
            values.push(data.address);
        }
        if (data.phoneNumber !== undefined) {
            fields.push("phone_number = ?");
            values.push(data.phoneNumber);
        }

        if (fields.length === 0)
            return true;

        const query = `UPDATE users SET ${fields.join(",")} WHERE user_id = ?`;
        values.push(id);
        const stmt = db.prepare(query);
        const info = stmt.run(...values);
        const ok = info.changes === 1;

        if (!ok) throw new DatabaseError("There was an error during user update.");
        return true;
    }

    static delete(id: number): boolean {
        const stmt = db.prepare("DELETE FROM users WHERE user_id = ?");
        const info = stmt.run(id);
        if (info.changes === 0) throw new NotFoundError("User record  not found");
        return true;
    }

    static processUserRowData(row: UserRecord): User {
        const user: User = {
            id: row.user_id,
            firstName: row.first_name,
            lastName: row.last_name,
            dateOfBirth: row.date_of_birth,
            createdAt: row.created_at
        };

        if (row.gender)
            user.gender = row.gender;
        if (row.home_address)
            user.address = row.home_address;

        return user;
    }
}
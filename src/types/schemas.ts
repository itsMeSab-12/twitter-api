import { z } from 'zod';

/* ------------------------------ Auth Schemas ------------------------------ */

/* ----------------------------- Register Schema ---------------------------- */

export const RegisterSchema = z.object({
    email: z.email("Invalid Email Format")
        .max(254, "Email too long")
        .refine((email) => !/\s/.test(email), {
            message: "Email should not contain whitespaces",
        }),
    password: z.string()
        .min(8, "Password must be at least 8 characters")
        .max(64, "Password too long")
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/,
            "Password must include at least one uppercase, lowercase, number and special character"
        ),
    firstName: z.string()
        .trim()
        .min(3, "First Name must be at least 3 characters long")
        .max(20, "First Name cannot exceed 20 characters")
        .regex(/^[A-Za-z']+$/),
    lastName: z.string()
        .trim()
        .min(1, "Last Name cannot be empty")
        .max(20, "Last Name cannot exceed 20 characters")
        .regex(/^[A-Za-z']+$/),
    dateOfBirth: z.string()
        .refine((val) => {
            const date = new Date(val);
            const now = new Date();
            const age = (now.getFullYear() - date.getFullYear());
            return age >= 13 && age <= 120 && date <= now;
        }, "Invalid Date of Birth"),
    isAdmin: z.boolean()
        .optional()
        .default(false),
    failedLoginCount: z.number()
        .optional()
        .default(0),
});

/* ------------------------------ Login Schema ------------------------------ */

export const LoginSchema = z.object({
    email: z.email("Invalid Email Format")
        .max(254, "Email too long")
        .refine((email) => !/\s/.test(email), {
            message: "Email should not contain whitespaces",
        }),
    password: z.string()
        .min(8, "Password must be at least 8 characters")
        .max(64, "Password too long")
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/,
            "Password must include at least one uppercase, lowercase, number and special character"
        )
})

/* ----------------------------------- ** ----------------------------------- */
